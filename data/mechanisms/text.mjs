// Written by scripts/mechanisms/render.mjs. Edit cards.cjs instead.
export const mechanismText = {
 "sn2": {
  "title": "SN​2: backside attack",
  "example": "Example: 2-bromooctane + OH⁻ (aqueous NaOH)",
  "height": 1761,
  "steps": [
   [
    "One step, no intermediate",
    "OH⁻ attacks carbon from the side opposite Br. The C–O bond forms while the C–Br bond breaks."
   ],
   [
    "Transition state (cannot be isolated)",
    "The three other groups lie in one plane. C is partly bonded to both O and Br."
   ],
   [
    "Product: octan-2-ol, inverted",
    "The groups flip like an umbrella in the wind: inversion of configuration."
   ]
  ],
  "key": "Rate = k[R–X][OH⁻].  CH3X > 1° > 2° > 3°",
  "beyond": [
   "(CH3)3C–CH2Br is 1° but reacts very slowly: the bulky group next door blocks the backside.",
   "In water or alcohol: I⁻ > Br⁻ > Cl⁻ > F⁻ as nucleophile. In DMSO or DMF the order reverses, because the small ions are no longer caged by solvent."
  ]
 },
 "sn1": {
  "title": "SN​1: carbocation first",
  "example": "Example: 2-bromo-2-methylpropane + OH⁻ (aqueous)",
  "height": 1724,
  "steps": [
   [
    "Step 1 (slow): C–Br breaks",
    "Br leaves with the bond pair. This step alone sets the rate."
   ],
   [
    "Step 2 (fast): OH⁻ attacks the carbocation",
    "The 3° carbocation is flat (sp²), so OH⁻ can attack from either face."
   ],
   [
    "Product: 2-methylpropan-2-ol",
    ""
   ]
  ],
  "key": "Rate = k[R–X].  3° > 2° > 1° > CH3X",
  "beyond": [
   "A carbocation can rearrange: H or CH3 shifts from the next carbon if that gives a more stable one.",
   "Racemisation is often not complete: the leaving X⁻ shields its own side for a moment, so there is slightly more inversion.",
   "A strong base with a 3° halide gives mostly alkene (E​2), so SN​1 is best with a weak nucleophile such as water."
  ]
 },
 "sn1-vs-sn2": {
  "title": "SN​2 or SN​1?",
  "example": "Same reaction, R–X → R–Nu, by two routes",
  "height": 1365,
  "steps": [
   [
    "Steps",
    "SN​2: One. SN​1: Two."
   ],
   [
    "Rate",
    "SN​2: k[R–X][Nu⁻]. SN​1: k[R–X]."
   ],
   [
    "In between",
    "SN​2: transition state only. SN​1: carbocation (intermediate)."
   ],
   [
    "Best substrate",
    "SN​2: CH3X > 1° > 2° > 3° (less crowding). SN​1: 3° > 2° > 1° > CH3X (stabler carbocation)."
   ],
   [
    "Also fast",
    "SN​2: allylic, benzylic. SN​1: allylic, benzylic."
   ],
   [
    "At a chiral C",
    "SN​2: inversion. SN​1: racemisation (both faces attacked)."
   ],
   [
    "Nucleophile",
    "SN​2: strong one helps. SN​1: strength does not change the rate."
   ],
   [
    "Solvent",
    "SN​2: polar aprotic (acetone, DMSO). SN​1: polar protic (water, alcohol)."
   ]
  ],
  "key": "2° halides can go either way: look at the nucleophile and the solvent.",
  "beyond": []
 },
 "e2": {
  "title": "E​2: H and X leave together",
  "example": "Example: 2-bromopentane + alcoholic KOH, heat",
  "height": 1345,
  "steps": [
   [
    "One step: three arrows at once",
    "The base takes a β-H. Its bond pair becomes the C=C as Br leaves. H and Br point opposite ways (anti)."
   ],
   [
    "Product: trans-pent-2-ene (major)",
    "Zaitsev: the alkene with more alkyl groups on C=C is the major product."
   ]
  ],
  "key": "Alcoholic KOH: OH⁻ and C2H5O⁻ act as the base. Rate = k[R–X][base]",
  "beyond": [
   "A bulky base such as (CH3)3CO⁻ takes the easier-to-reach H, so the less substituted alkene can be major (Hofmann product).",
   "In a cyclohexane ring, H and X must both be axial, on opposite faces. This can overrule Zaitsev."
  ]
 },
 "dehydration": {
  "title": "Acid dehydration of an alcohol",
  "example": "Example: ethanol, conc. H2SO4, 443 K",
  "height": 1866,
  "steps": [
   [
    "Step 1: O picks up H⁺",
    "OH⁻ is a poor leaving group. Protonation turns it into water, a good one."
   ],
   [
    "Step 2 (slow): water leaves",
    "The C–O bond pair goes with oxygen. A carbocation is left."
   ],
   [
    "Step 3 (fast): a β-H is lost",
    "Water takes H⁺. The C–H bond pair becomes the C=C."
   ],
   [
    "Product: ethene (acid is given back)",
    ""
   ]
  ],
  "key": "Ease: 3° > 2° > 1°, the order of carbocation stability",
  "beyond": [
   "NCERT draws a 1° carbocation here. It is too unstable to exist freely: in 1° alcohols water and the β-H leave together (E​2). 2° and 3° alcohols do go through the carbocation (E​1).",
   "Watch for rearrangement: 3,3-dimethylbutan-2-ol gives mainly 2,3-dimethylbut-2-ene, after a CH3 shift.",
   "At 413 K ethanol gives ethoxyethane instead (SN​2)."
  ]
 },
 "aldol": {
  "title": "Aldol condensation",
  "example": "Example: ethanal, dilute NaOH, then heat",
  "height": 2650,
  "steps": [
   [
    "Step 1: OH⁻ takes an α-H",
    "The α-H is acidic: the negative charge left on C is shared with O (enolate ion)."
   ],
   [
    "Step 2: carbanion attacks another C=O",
    "The new C–C bond forms here: α-C of one molecule to C=O carbon of the other."
   ],
   [
    "Step 3: O⁻ takes H from water",
    "OH⁻ is given back, so it is a catalyst."
   ],
   [
    "Aldol: 3-hydroxybutanal. Step 4: heat",
    "On heating, OH⁻ takes the remaining α-H."
   ],
   [
    "Step 5: OH⁻ leaves, C=C forms",
    "The new C=C is conjugated with C=O, which is why water is lost easily."
   ],
   [
    "Product: but-2-enal",
    ""
   ]
  ],
  "key": "Aldol needs one α-H; losing water this way needs two. Aldehyde with no α-H: think Cannizzaro.",
  "beyond": [
   "OH⁻ is a poor leaving group. It can leave in step 5 because the carbanion pushes it out (called E​1cB).",
   "If one molecule has two C=O groups, it can attack itself. 5- and 6-membered rings form best."
  ]
 },
 "cannizzaro": {
  "title": "Cannizzaro reaction",
  "example": "Example: benzaldehyde, conc. NaOH (no α-H)",
  "height": 1969,
  "steps": [
   [
    "Step 1: OH⁻ adds to C=O",
    "With no α-H to take, OH⁻ attacks the carbonyl carbon."
   ],
   [
    "Step 2 (slow): hydride (H⁻) shifts",
    "O⁻ re-forms C=O and pushes H, with its bond pair, onto a second aldehyde."
   ],
   [
    "Step 3 (fast): H⁺ transfer",
    "The acid gives H⁺ to the stronger base, the alkoxide."
   ],
   [
    "Products: one oxidised, one reduced",
    ""
   ]
  ],
  "key": "The H that moves comes from the other aldehyde, not from water.",
  "beyond": [
   "Proof: in D2O, no D is found on the CH2 carbon of the alcohol.",
   "Crossed Cannizzaro with HCHO: OH⁻ adds to HCHO fastest, so HCHO is oxidised to HCOO⁻ and the other aldehyde is reduced to the alcohol."
  ]
 },
 "reimer-tiemann": {
  "title": "Reimer–Tiemann reaction",
  "example": "Phenol + CHCl3 + aqueous NaOH, then H3O⁺",
  "height": 2772,
  "steps": [
   [
    "Step 1: OH⁻ takes H from CHCl3",
    "Three Cl atoms make this H acidic."
   ],
   [
    "Step 2: Cl⁻ leaves, giving :CCl2",
    "Dichlorocarbene has only 6 electrons on C, so it is the electrophile."
   ],
   [
    "Step 3: phenoxide attacks :CCl2",
    "O⁻ pushes electrons into the ring; the ortho carbon attacks. (NaOH has already turned phenol into phenoxide.)"
   ],
   [
    "Step 4: H shifts, ring is aromatic again",
    "CCl2⁻ ends up with H, the ring C loses H (water carries it across)."
   ],
   [
    "Step 5: NaOH hydrolyses CHCl2 to CHO",
    "Both Cl are replaced by OH; CH(OH)2 then loses water."
   ],
   [
    "Product: salicylaldehyde (ortho, major)",
    ""
   ]
  ],
  "key": "Electrophile: :CCl2 (neutral), not a cation",
  "beyond": [
   "CCl4 in place of CHCl3 gives salicylic acid.",
   "In step 5 the ring O⁻ helps push Cl⁻ out, so hydrolysis is easy."
  ]
 },
 "e1": {
  "title": "E​1: carbocation, then alkene",
  "example": "Example: 2-bromo-2-methylbutane, warm ethanol (weak base)",
  "height": 1691,
  "steps": [
   [
    "Step 1 (slow): C–Br breaks",
    "Same first step as SN​1."
   ],
   [
    "Step 2 (fast): a β-H is lost",
    "Ethanol takes H⁺. The C–H bond pair becomes the C=C."
   ],
   [
    "Major alkene: 2-methylbut-2-ene",
    "Zaitsev: the more substituted alkene."
   ]
  ],
  "key": "Rate = k[R–X].  3° > 2° > 1°",
  "beyond": [
   "SN​1 and E​1 share the same carbocation, so both products form. Here the ether from SN​1 forms too. Heating raises the share of alkene.",
   "The carbocation can rearrange before it loses H.",
   "H and X need not be anti, because X has already left."
  ]
 },
 "e1-vs-e2": {
  "title": "E​2 or E​1?",
  "example": "Same change, H–C–C–X → C=C, by two routes",
  "height": 1213,
  "steps": [
   [
    "Steps",
    "E​2: One. E​1: Two."
   ],
   [
    "Rate",
    "E​2: k[R–X][base]. E​1: k[R–X]."
   ],
   [
    "In between",
    "E​2: transition state only. E​1: carbocation (can rearrange)."
   ],
   [
    "Base",
    "E​2: strong (alc. KOH, C2H5O⁻). E​1: weak (water, alcohol)."
   ],
   [
    "Substrate",
    "E​2: 3° > 2° > 1°. E​1: 3° > 2° > 1° (1° almost never)."
   ],
   [
    "Position of H and X",
    "E​2: anti. E​1: no requirement."
   ],
   [
    "Main alkene",
    "E​2: Zaitsev; Hofmann with a bulky base. E​1: Zaitsev."
   ],
   [
    "Competes with",
    "E​2: SN​2. E​1: SN​1."
   ],
   [
    "Typical case",
    "E​2: R–X + alc. KOH. E​1: 2°, 3° alcohol + conc. acid, heat."
   ]
  ],
  "key": "Strong base: E​2. Weak base and a good carbocation: E​1.",
  "beyond": []
 },
 "br2-addition": {
  "title": "Br2 + alkene: opposite sides",
  "example": "Example: cyclohexene + Br2 in CCl4",
  "height": 1672,
  "steps": [
   [
    "Step 1: a bromonium ion forms",
    "The π bond attacks one Br, the other leaves as Br⁻. A lone pair on Br closes the ring at the same time, so there is no open carbocation."
   ],
   [
    "Step 2: Br⁻ attacks from behind",
    "Br⁺ covers the front face. Br⁻ can only reach a carbon from the back, like SN​2."
   ],
   [
    "Product: trans-1,2-dibromocyclohexane",
    "One Br in front, one behind: anti addition."
   ]
  ],
  "key": "Bromonium ion → anti addition (opposite sides)",
  "beyond": [
   "trans-But-2-ene gives the meso dibromide; cis-but-2-ene gives a racemic mixture.",
   "With bromine water, H2O opens the ring instead. OH goes to the more substituted carbon, Br to the other, still anti.",
   "Same-side (syn) additions: H2/Ni, hydroboration, cold dilute KMnO4. These have no bromonium ion."
  ]
 },
 "neighbouring-br": {
  "title": "When Br keeps the same side",
  "example": "Example: 3-bromobutan-2-ol + HBr (one diastereomer)",
  "height": 1874,
  "steps": [
   [
    "Step 1: the neighbouring Br attacks",
    "H⁺ has turned OH into OH2⁺. Br on the next carbon pushes water out from the back. First inversion."
   ],
   [
    "Step 2: Br⁻ opens the bromonium ion",
    "Br⁻ must come from the side opposite the ring. Second inversion at the same carbon."
   ],
   [
    "Product: new Br where OH was",
    "Two inversions = retention. Here the product is meso-2,3-dibromobutane."
   ]
  ],
  "key": "Retention = two SN​2-type inversions, one after the other",
  "beyond": [
   "This is neighbouring group participation. It is usually faster than plain substitution, because the attacking group is already in the molecule.",
   "Other groups that do this: –S–R, –O⁻, –COO⁻, –I.",
   "It needs the neighbouring group anti to the leaving group."
  ]
 }
};
