const pictureBucket = 'atlas-review-pictures';

function result(response) {
  if (response.error) throw response.error;
  return response.data;
}

function entryFrom(row) {
  return {key: row.reaction_key, saved: row.saved, note: row.note, picturePath: row.picture_path};
}

export function createAtlasService(supabase, provider = 'google') {
  return {
    provider,
    onSession(callback) {
      supabase.auth.onAuthStateChange((event, session) => {
        // Release the auth lock before the UI fetches this account's data.
        setTimeout(() => callback(session?.user ?? null), 0);
      });
    },
    async signInWithGoogle() {
      const redirectTo = new URL(location.pathname, location.origin).href;
      result(await supabase.auth.signInWithOAuth({provider: 'google', options: {redirectTo, scopes: 'openid email profile'}}));
    },
    async sendCode(email) {
      result(await supabase.auth.signInWithOtp({email}));
    },
    async verifyCode(email, token) {
      result(await supabase.auth.verifyOtp({email, token, type: 'email'}));
    },
    async signOut() {
      result(await supabase.auth.signOut({scope: 'local'}));
    },
    account(user, refresh, refreshQuiz) {
      const id = user.id;
      const pictures = supabase.storage.from(pictureBucket);
      const channel = supabase.channel('atlas-study-' + id + '-' + crypto.randomUUID());
      channel.on('postgres_changes', {
        event: '*', schema: 'public', table: 'atlas_reviews', filter: 'user_id=eq.' + id,
      }, refresh);
      for (const table of ['atlas_quiz_attempts', 'atlas_quiz_rounds']) {
        channel.on('postgres_changes', {event: '*', schema: 'public', table, filter: 'user_id=eq.' + id}, refreshQuiz);
      }
      channel.subscribe();
      return {
        id,
        dispose() { void supabase.removeChannel(channel); },
        async quizProgress() {
          const rows = result(await supabase.rpc('atlas_quiz_progress'));
          return rows.map(row => ({
            id: row.question_id, answer: row.answer, correct: row.correct, count: Number(row.count),
            lastMiss: row.last_miss, updatedAt: Date.parse(row.updated_at), version: row.version,
          }));
        },
        async saveQuizAttempts(attempts) {
          if (!attempts.length) return;
          result(await supabase.from('atlas_quiz_attempts').upsert(attempts.map(entry => ({
            user_id: id, event_id: entry.version, question_id: entry.id, answer: entry.answer,
            correct: entry.correct, attempt_count: entry.count, last_miss: entry.lastMiss,
            answered_at: new Date(entry.updatedAt).toISOString(),
          })), {onConflict: 'user_id,event_id', ignoreDuplicates: true}));
        },
        async quizRounds() {
          const rows = result(await supabase.from('atlas_quiz_rounds')
            .select('exam,state,edited_at,version').eq('user_id', id));
          return rows.map(row => ({exam: row.exam, state: row.state, updatedAt: Date.parse(row.edited_at), version: row.version}));
        },
        async saveQuizRound(exam, {state, updatedAt, version}) {
          result(await supabase.rpc('atlas_save_quiz_round', {
            viewer: id, exam_key: exam, round_state: state, edited: new Date(updatedAt).toISOString(), edit_version: version,
          }));
        },
        async entries() {
          const rows = result(await supabase.from('atlas_reviews')
            .select('reaction_key,saved,note,picture_path').eq('user_id', id));
          return rows.map(entryFrom);
        },
        async patch(key, changes, fillOnly = false) {
          const patch = {...changes};
          let uploadedPath;
          if (Object.hasOwn(patch, 'picture')) {
            const file = patch.picture;
            if (file) {
              uploadedPath = id + '/' + crypto.randomUUID();
              result(await pictures.upload(uploadedPath, file, {contentType: file.type}));
            }
            delete patch.picture;
            patch.picture_path = uploadedPath ?? null;
          }
          const {review, previous_path: previousPath} = result(await supabase.rpc('atlas_patch_review', {
            viewer: id, item_key: key, changes: patch, fill_only: fillOnly,
          }));
          // A newer upload may win on another device. Delete only explicitly displaced files.
          const obsolete = [previousPath, uploadedPath].filter(path => path && path !== review.picture_path);
          if (obsolete.length) await pictures.remove([...new Set(obsolete)]).catch(() => {});
          return entryFrom(review);
        },
        async getPicture(path) {
          return result(await pictures.download(path));
        },
        async hasTesterInterest() {
          const row = result(await supabase.from('atlas_tester_interest')
            .select('opted_in').eq('user_id', id).maybeSingle());
          return Boolean(row?.opted_in);
        },
        async setTesterInterest(optedIn) {
          result(await supabase.from('atlas_tester_interest').upsert({
            user_id: id, opted_in: optedIn, updated_at: new Date().toISOString(),
          }));
        },
      };
    },
  };
}
