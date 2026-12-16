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
   "In water or alcohol: I⁻ > Br⁻ > Cl⁻ > F⁻ as nucleophile. In polar aprotic solvents such as DMSO or DMF the trend can reverse because small halide ions are less strongly solvated."
  ]
 },
 "sn1": {
  "title": "SN​1: carbocation first",
  "example": "Example: 2-bromo-2-methylpropane + H2O (aqueous solvolysis)",
  "height": 2235,
  "steps": [
   [
    "Step 1 (slow): C–Br breaks",
    "Br leaves with the bond pair. This step alone sets the rate."
   ],
   [
    "Step 2 (fast): H2O attacks the carbocation",
    "The planar (sp²) carbocation can be attacked from either face. The water oxygen gains a bond and becomes positively charged."
   ],
   [
    "Step 3: water removes a proton",
    "The O–H bond pair returns to oxygen. Neutral alcohol and hydronium form."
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
  "height": 1431,
  "steps": [
   [
    "Key steps",
    "SN​2: One. SN​1: Two; proton loss if needed."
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
    "SN​2: unhindered allylic and benzylic. SN​1: allylic and benzylic."
   ],
   [
    "At a chiral C",
    "SN​2: inversion. SN​1: both faces can react (often some inversion bias)."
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
  "key": "With secondary halides, check the nucleophile and solvent. A strong base can favour elimination.",
  "beyond": []
 },
 "e2": {
  "title": "E​2: H and X leave together",
  "example": "Example: 2-bromopentane + alcoholic KOH, heat",
  "height": 1345,
  "steps": [
   [
    "One step: three arrows at once",
    "The base takes a β-H. Its bond pair becomes the C=C as Br leaves. H–C–C–Br is anti-periplanar, with a dihedral angle of 180°."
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
  "title": "NCERT model: ethanol dehydration",
  "example": "Ethanol, conc. H2SO4, 443 K",
  "height": 1934,
  "steps": [
   [
    "Step 1: O picks up H⁺",
    "OH⁻ is a poor leaving group. Protonation turns it into water, a good one."
   ],
   [
    "Step 2 (slow): water leaves",
    "In the textbook model, the C–O bond pair goes with oxygen, leaving a carbocation."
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
  "key": "Ease of acid dehydration generally follows 3° > 2° > 1°.",
  "beyond": [
   "The free ethyl cation is part of NCERT’s model. Primary alcohols are usually explained by concerted loss of water and β-H. Secondary and tertiary examples can proceed by E​1 through a carbocation.",
   "Watch for rearrangement: 3,3-dimethylbutan-2-ol gives mainly 2,3-dimethylbut-2-ene, after a CH3 shift.",
   "At 413 K ethanol gives ethoxyethane instead (SN​2)."
  ]
 },
 "aldol": {
  "title": "Aldol condensation",
  "example": "Example: ethanal, dilute NaOH, then heat",
  "height": 2718,
  "steps": [
   [
    "Step 1: OH⁻ takes an α-H",
    "The α-H is acidic: the negative charge left on C is shared with O (enolate ion)."
   ],
   [
    "Step 2: the enolate attacks another C=O",
    "The C-centred resonance form shows the bond from the donor’s α-C to the acceptor’s carbonyl carbon."
   ],
   [
    "Step 3: O⁻ takes H from water",
    "OH⁻ is given back, so it is a catalyst."
   ],
   [
    "Aldol: 3-hydroxybutanal. Step 4: heat",
    "On heating, OH⁻ takes another α-H from the same carbon."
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
  "key": "The donor needs an α-H for addition and another at that same carbon for the shown dehydration.",
  "beyond": [
   "OH⁻ is a poor leaving group. It can leave in step 5 because the carbanion pushes it out (called E​1cB).",
   "If one molecule has two C=O groups, it can attack itself. 5- and 6-membered rings form best."
  ]
 },
 "cannizzaro": {
  "title": "Cannizzaro reaction",
  "example": "Example: benzaldehyde, hot conc. NaOH (no α-H)",
  "height": 2002,
  "steps": [
   [
    "Step 1: OH⁻ adds to C=O",
    "With no α-H to take, OH⁻ attacks the carbonyl carbon."
   ],
   [
    "Step 2 (slow): hydride (H⁻) shifts",
    "As C=O re-forms, the C–H bond transfers hydride directly to the second aldehyde carbonyl."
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
  "key": "The hydrogen transferred to carbon comes from the donor aldehyde.",
  "beyond": [
   "A solvent isotope label can exchange at the alcohol’s O–H; the hydride-transfer step supplies H at carbon.",
   "Crossed Cannizzaro with HCHO: Formaldehyde usually serves as the hydride donor and gives formate. The other aldehyde gives the alcohol."
  ]
 },
 "reimer-tiemann": {
  "title": "Reimer–Tiemann reaction",
  "example": "Phenol + CHCl3 + aqueous NaOH, then H3O⁺",
  "height": 3137,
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
    "Step 4: proton transfer restores aromaticity",
    "The arrows summarise proton transfer from the ring carbon to the dichloromethyl group. Solvent can mediate proton transfer."
   ],
   [
    "Step 5: OH⁻ replaces both Cl",
    "Each Cl is swapped for OH. Two OH on one carbon is a gem-diol, which is unstable."
   ],
   [
    "Step 6: net loss of water",
    "The circled OH and H leave together as H2O, and C=O forms. So the aldehyde O comes from OH⁻, not from CHCl3. (In base, one O–H first loses H⁺, then OH⁻ leaves.)"
   ],
   [
    "Product: salicylaldehyde (ortho, major)",
    ""
   ]
  ],
  "key": "The electrophile is neutral dichlorocarbene, :CCl2.",
  "beyond": []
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
  "example": "Two pathways for β-elimination",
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
    "E​2: anti-periplanar. E​1: no requirement."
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
    "E​2: R–X + alc. KOH. E​1: 2°, 3° alcohol + acid, heat."
   ]
  ],
  "key": "A strong base favours E​2. E​1 requires a substrate that can form a carbocation.",
  "beyond": []
 },
 "br2-addition": {
  "title": "Br2 + alkene: opposite sides",
  "example": "Example: cyclohexene + Br2 in CCl4",
  "height": 1740,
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
    "The two bromines are trans. Attack on either face of cyclohexene gives a racemic pair; one enantiomer is shown."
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
  "title": "Neighbouring bromine participation",
  "example": "Example: (2S,3R)-3-bromobutan-2-ol + HBr",
  "height": 1940,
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
   "This is neighbouring group participation. Intramolecular attack can speed up substitution by holding the attacking group close to the reaction centre.",
   "Other groups that do this: –S–R, –O⁻, –COO⁻, –I.",
   "For the backside attack shown here, the participating Br must approach opposite the leaving group."
  ]
 },
 "alkene-hx": {
  "title": "HBr + alkene: Markovnikov addition",
  "example": "Example: propene + HBr (no peroxide)",
  "height": 1824,
  "steps": [
   [
    "Step 1 (slow): the C=C attacks H of H–Br",
    "The π bond pair goes to H and the H–Br bond pair goes to Br. H joins the CH2 end, so the + charge is on the middle carbon: a 2° carbocation."
   ],
   [
    "Step 2 (fast): Br⁻ attacks the carbocation",
    "The Br⁻ lone pair forms the C–Br bond to the + carbon."
   ],
   [
    "Product: 2-bromopropane",
    "Br ends on the middle carbon (Markovnikov product)."
   ]
  ],
  "key": "Slow step: C=C + H–Br gives the more stable carbocation. H goes to the carbon with more H.",
  "beyond": [
   "If H added to the middle carbon instead, a 1° cation would form, which is much less stable. So H usually goes to the carbon that already has more H atoms (Markovnikov’s rule).",
   "Carbocations can rearrange. 3-Methylbut-1-ene + HCl gives 2-chloro-3-methylbutane, and also some 2-chloro-2-methylbutane, because the first 2° cation can take an H from the next carbon and become a 3° cation."
  ]
 },
 "alkene-hydration": {
  "title": "Acid-catalysed hydration of an alkene",
  "example": "Example: propene + H2O, dilute H2SO4 (H3O⁺)",
  "height": 2313,
  "steps": [
   [
    "Step 1 (slow): the C=C takes H⁺ from H3O⁺",
    "The π bond pair goes to H and the O–H bond pair goes to O. This leaves water and a 2° carbocation (H joins the CH2 end)."
   ],
   [
    "Step 2 (fast): water attacks the carbocation",
    "A water lone pair forms the C–O bond. The oxygen now has three bonds, so it carries a + charge."
   ],
   [
    "Step 3: water removes a proton",
    "The O–H bond pair returns to oxygen. This gives the neutral alcohol and H3O⁺ again, so the acid is a catalyst."
   ],
   [
    "Product: propan-2-ol",
    "OH ends on the middle carbon (Markovnikov product)."
   ]
  ],
  "key": "Same carbocation as in dehydration: the reaction runs forwards or backwards.",
  "beyond": [
   "Hydration and dehydration are the reverse of each other. Excess water and dilute acid favour the alcohol; conc. acid and heat favour the alkene.",
   "Hydroboration–oxidation (1. BH3·THF, 2. H2O2/OH⁻) gives propan-1-ol from propene instead. There is no carbocation, so no Markovnikov orientation and no rearrangement."
  ]
 },
 "hbr-peroxide": {
  "title": "Peroxide effect: radical addition of HBr",
  "example": "Example: propene + HBr, with an organic peroxide (R–O–O–R)",
  "height": 2686,
  "steps": [
   [
    "Initiation 1: the O–O bond breaks",
    "Half-headed arrows move one electron each. Heat or light splits the weak O–O bond into two RO• radicals (• is an unpaired electron)."
   ],
   [
    "Initiation 2: RO• takes H from H–Br",
    "The unpaired electron of RO• and one electron of H–Br make the O–H bond. The other electron of H–Br stays on Br, giving Br•."
   ],
   [
    "Propagation 1: Br• adds to the CH2 end",
    "One electron from Br• and one from the π bond make the C–Br bond. The other π electron stays on the middle carbon: a 2° radical, more stable than 1°."
   ],
   [
    "Propagation 2: the radical takes H from H–Br",
    "The radical electron and one electron of H–Br make the C–H bond. The other electron of H–Br stays on Br, so a new Br• is made."
   ],
   [
    "Product: 1-bromopropane",
    "Br ends on the end carbon (anti-Markovnikov). The new Br• starts another round of propagation 1, so the chain goes on until two radicals meet."
   ]
  ],
  "key": "Br• adds to the end carbon, giving the more stable 2° radical, so Br ends up on the CH2 carbon.",
  "beyond": [
   "With HCl the H-abstraction step is usually too slow because the H–Cl bond is strong. With HI, I• tends to combine to form I2 instead of adding to the C=C. So the radical route is mainly seen with HBr.",
   "Only a little peroxide is needed: it starts the chain, and each Br• made in propagation 2 goes on to react again."
  ]
 },
 "radical-halogenation": {
  "title": "Radical chain: chlorination of methane",
  "example": "Example: CH4 + Cl2, light (UV)",
  "height": 2603,
  "steps": [
   [
    "Initiation: light splits Cl–Cl",
    "Half-headed arrows move one electron each. The Cl–Cl bond splits evenly into two Cl• radicals (• is an unpaired electron)."
   ],
   [
    "Propagation 1: Cl• takes H from CH4",
    "The Cl• electron and one electron of the C–H bond make the H–Cl bond. The other electron of the C–H bond stays on carbon, giving the methyl radical •CH3."
   ],
   [
    "Propagation 2: •CH3 takes Cl from Cl–Cl",
    "The unpaired electron on carbon and one electron of the Cl–Cl bond make the C–Cl bond. The other electron stays on Cl, so a new Cl• is made."
   ],
   [
    "Termination: two radicals join",
    "One example: two •CH3 combine and give ethane. Cl• + Cl• → Cl2 and •CH3 + Cl• → CH3Cl also end the chain."
   ],
   [
    "Product: chloromethane (and HCl)",
    "With excess Cl2 the same steps go on to CH2Cl2, CHCl3 and CCl4."
   ]
  ],
  "key": "Chain reaction: the Cl• used in propagation 1 is made again in propagation 2.",
  "beyond": [
   "In larger alkanes the H taken is usually easier in the order 3° > 2° > 1°, because the radical left behind is more stable (more alkyl groups to share the unpaired electron).",
   "Bromination is far more selective than chlorination, because Br• is less reactive. For example, bromination of 2-methylpropane gives almost only 2-bromo-2-methylpropane, while chlorination also gives a good share of 1-chloro-2-methylpropane."
  ]
 },
 "nitration": {
  "title": "Nitration of benzene",
  "example": "Example: benzene + conc. HNO3 / conc. H2SO4, warm",
  "height": 3040,
  "steps": [
   [
    "Step 1: H2SO4 protonates HNO3",
    "The OH oxygen of HNO3 takes H⁺ from H2SO4, the stronger acid. H2SO4 becomes HSO4⁻."
   ],
   [
    "Step 2: water leaves, NO2⁺ forms",
    "The N–O bond pair goes to O, so water leaves. An O⁻ lone pair moves in to make a second N=O. NO2⁺ is linear: O=N⁺=O."
   ],
   [
    "Step 3 (slow): the ring attacks NO2⁺",
    "The ring π electrons form a bond to N, and one N=O π pair goes to O, so N keeps four bonds. The ring keeps two π bonds and a + charge: the arenium ion."
   ],
   [
    "Step 4 (fast): H⁺ is lost from the sp3 carbon",
    "The + charge is shared by three ring carbons (one form is drawn). HSO4⁻ takes H⁺, and the C–H bond pair restores the aromatic ring."
   ],
   [
    "Product: nitrobenzene",
    "The ring H is replaced by NO2. The acid is regenerated."
   ]
  ],
  "key": "Slow step: ring + NO2⁺. The ring H is replaced by NO2.",
  "beyond": [
   "Directing effects: –OH, alkyl groups and halogens direct ortho/para. –NO2, –CN, –CHO, –COR and –COOH direct meta.",
   "Aniline exception: unprotonated –NH2 directs ortho/para. In the strongly acidic nitrating mixture, aniline can form the anilinium ion (–NH3⁺), which directs meta. NCERT reports 47% meta product for direct nitration of aniline.",
   "H2SO4 is needed because HNO3 alone makes very little NO2⁺. H2SO4 protonates HNO3 and takes up the water that is formed."
  ]
 },
 "friedel-crafts-acylation": {
  "title": "Friedel–Crafts acylation",
  "example": "Example: benzene + CH3COCl, anhydrous AlCl3",
  "height": 2619,
  "steps": [
   [
    "Step 1: AlCl3 takes Cl from the acid chloride",
    "AlCl3 is a Lewis acid. A Cl lone pair bonds to Al, and the C–Cl bond pair stays on Cl. This leaves the acylium ion, drawn here as CH3–C⁺=O (the form CH3–C≡O⁺ also contributes)."
   ],
   [
    "Step 2 (slow): the ring attacks the acylium ion",
    "The ring π electrons form a bond to the carbonyl carbon. The ring keeps two π bonds and a + charge (arenium ion)."
   ],
   [
    "Step 3 (fast): H⁺ is lost from the sp3 carbon",
    "AlCl4⁻ takes H⁺, and the C–H bond pair restores the aromatic ring. HCl and AlCl3 are released."
   ],
   [
    "Product: acetophenone",
    "The ketone holds on to AlCl3, so water is added at the end to free it."
   ]
  ],
  "key": "Slow step: ring + acylium ion. The ring H is replaced by C(=O)CH3.",
  "beyond": [
   "There is no rearrangement, unlike alkylation: the acylium ion is stabilised by the O lone pair and keeps its structure. (1-Chloropropane with benzene and AlCl3 gives mainly cumene, via a rearranged carbocation.)",
   "The ring is too poor in electrons for the reaction when it carries a strong electron-withdrawing group such as –NO2, so nitrobenzene does not react. Rings with –NH2 also fail, because the amine binds AlCl3.",
   "At least one equivalent of AlCl3 is needed, not a catalytic amount, because the product ketone binds AlCl3 and keeps it back."
  ]
 },
 "hcn-addition": {
  "title": "Cyanohydrin formation (HCN addition)",
  "example": "Example: propanone + HCN, trace of base",
  "height": 2023,
  "steps": [
   [
    "Step 1 (slow): CN⁻ attacks the carbonyl carbon",
    "CN⁻ is made when a trace of base takes H⁺ from HCN. Its carbon lone pair bonds to the carbonyl carbon, and the C=O π pair goes to O."
   ],
   [
    "Step 2 (fast): O⁻ takes H⁺ from HCN",
    "The O⁻ lone pair bonds to H, and the H–C bond pair stays on carbon. This makes CN⁻ again, so CN⁻ is a catalyst."
   ],
   [
    "Product: 2-hydroxy-2-methylpropanenitrile",
    "A cyanohydrin: OH and CN are on the same carbon."
   ]
  ],
  "key": "The nucleophile is CN⁻, not HCN. The reaction is reversible.",
  "beyond": [
   "Aldehydes usually react faster than ketones. An aldehyde has one small H where a ketone has a second alkyl group, so its carbonyl carbon is less crowded and is usually more positive (alkyl groups donate electrons).",
   "Heating the cyanohydrin with dilute acid turns C≡N into COOH and gives a 2-hydroxy acid. So the reaction also adds one carbon to the chain."
  ]
 },
 "grignard-addition": {
  "title": "Grignard reagent + aldehyde",
  "example": "Example: CH3MgBr + ethanal (dry ether), then H3O⁺",
  "height": 1951,
  "steps": [
   [
    "Step 1: the C–Mg bond pair attacks C=O",
    "The carbon of the C–Mg bond is δ− and acts as a carbanion. The bond pair forms a C–C bond to the carbonyl carbon, and the C=O π pair goes to O. This gives an alkoxide and MgBr⁺."
   ],
   [
    "Step 2: acid protonates the alkoxide",
    "The O⁻ lone pair takes H⁺ from H3O⁺. This gives the alcohol; MgBr⁺ stays in the water as a magnesium salt."
   ],
   [
    "Product: propan-2-ol",
    "A 2° alcohol: the new CH3 is bonded to the old carbonyl carbon."
   ]
  ],
  "key": "R⁻ from R–MgX adds to C=O, then H3O⁺ gives the alcohol.",
  "beyond": [
   "The carbonyl compound sets the type of alcohol: HCHO gives a 1° alcohol, any other aldehyde a 2° alcohol, and a ketone a 3° alcohol.",
   "Water, alcohols and acids destroy the reagent (R–MgX + H2O → R–H + Mg(OH)X). So the reaction is run in dry ether, and the acid is added only at the end."
  ]
 },
 "oxime-formation": {
  "title": "Oxime formation (ammonia derivatives)",
  "example": "Example: propanone + NH2OH, mildly acidic solution",
  "height": 3368,
  "steps": [
   [
    "Step 1: the N lone pair attacks C=O",
    "The N of NH2OH is the nucleophile. The C=O π pair goes to O, giving a charged intermediate."
   ],
   [
    "Step 2: proton transfers (summarised)",
    "The solvent moves one H⁺ from N to O in quick steps. The path is not one step, so no curved arrows are drawn. The result is neutral."
   ],
   [
    "Step 3: acid protonates the C–OH",
    "Mild acid puts H⁺ on the oxygen of the carbon–OH group, so it can leave as water."
   ],
   [
    "Step 4: water leaves, N lone pair forms C=N",
    "The C–O bond pair goes to O, so water leaves. The N lone pair moves in to make C=N, and N now carries a + charge."
   ],
   [
    "Step 5: base removes H⁺ from N",
    "Water takes H⁺ from N. The N–H bond pair becomes a lone pair on N, so the C=N bond is neutral again."
   ],
   [
    "Product: propanone oxime",
    "C=O has become C=N–OH. Hydrazine, semicarbazide and 2,4-DNP react in the same way."
   ]
  ],
  "key": "Addition, then loss of water: C=O becomes C=N–OH. It runs best in mildly acidic solution.",
  "beyond": [
   "Why pH matters (about 4–5): in strong acid, much of the NH2OH is protonated (NH3OH⁺) and has no lone pair for step 1. In weak acid or base, there is too little H⁺ to turn the C–OH into water in step 3, so step 4 is slow. The rate is highest in between.",
   "The same steps work for other ammonia derivatives (hydrazine, phenylhydrazine, semicarbazide, 2,4-dinitrophenylhydrazine). Only the group on N changes."
  ]
 },
 "esterification": {
  "title": "Fischer esterification",
  "example": "Example: CH3COOH + C2H5OH, conc. H2SO4, heat",
  "height": 3408,
  "steps": [
   [
    "Step 1: the C=O oxygen takes H⁺",
    "H⁺ comes from conc. H2SO4. It goes onto the C=O oxygen, which makes the carbonyl carbon much more positive."
   ],
   [
    "Step 2: ethanol attacks the carbonyl carbon",
    "An ethanol lone pair bonds to the carbonyl carbon, and the C=O π pair goes to O. The ethanol oxygen now has three bonds, so it is +."
   ],
   [
    "Step 3: proton transfer (summarised)",
    "One H⁺ moves from the ethanol oxygen to an OH oxygen in quick steps, so no curved arrows are drawn. This turns an OH into OH2⁺, a good leaving group."
   ],
   [
    "Step 4: water leaves",
    "An OH lone pair moves in to make C=O⁺, and the C–OH2⁺ bond pair goes to O, so water leaves."
   ],
   [
    "Step 5: H⁺ is lost",
    "Water takes H⁺ from the C=O⁺–H oxygen. The O–H bond pair becomes a lone pair, and the C=O is neutral again."
   ],
   [
    "Product: ethyl ethanoate",
    "The acid catalyst is given back, and water is the other product."
   ]
  ],
  "key": "Acid makes C=O more positive; water leaves from the tetrahedral intermediate. Every step is reversible.",
  "beyond": [
   "A labelling test shows where the oxygens go. With ethanol labelled with 18O, the 18O ends up in the ester, not in the water. So the water’s oxygen comes from the acid, and the ester keeps the oxygen of the alcohol.",
   "Run backwards, the same steps are acid-catalysed ester hydrolysis. Excess alcohol or removing water pushes the equilibrium towards the ester."
  ]
 },
 "ether-hi": {
  "title": "Ether cleavage by HI",
  "example": "Example: methoxyethane (CH3–O–C2H5) + HI (1 equiv.), heat",
  "height": 1936,
  "steps": [
   [
    "Step 1: the ether oxygen takes H⁺ from HI",
    "An O lone pair bonds to H, and the H–I bond pair goes to I, so I⁻ is made. A neutral alcohol group leaves more easily than an alkoxide ion would."
   ],
   [
    "Step 2 (slow): I⁻ attacks the CH3 carbon",
    "I⁻ attacks the less crowded methyl carbon from the side opposite O (SN​2). The C–I bond forms as the C–O bond breaks."
   ],
   [
    "Products: iodomethane and ethanol",
    "With excess HI, the ethanol is also converted to iodoethane."
   ]
  ],
  "key": "HI protonates O, then I⁻ attacks the smaller alkyl group by SN​2.",
  "beyond": [
   "A 3° (or benzylic) group goes the other way: the C–O bond breaks first (SN​1) and I ends up on the 3° carbon. For example, (CH3)3C–O–CH3 + HI gives (CH3)3C–I + CH3OH.",
   "Anisole: the O–C(ring) bond is not cleaved, because I⁻ cannot attack an sp2 ring carbon by SN​2 or SN​1. So anisole + HI gives phenol + CH3I.",
   "HI works better than HBr or HCl: it is a stronger acid and I⁻ is a better nucleophile."
  ]
 },
 "haloform": {
  "title": "Iodoform (haloform) reaction",
  "example": "Example: propanone + I2 / NaOH",
  "height": 3702,
  "steps": [
   [
    "Step 1: OH⁻ takes an α-H",
    "The α-H is acidic. The pair left on carbon is shared with O (enolate ion). The C-centred form is drawn."
   ],
   [
    "Step 2: the carbanion attacks I2",
    "The carbon lone pair bonds to one I of I–I, and the I–I bond pair leaves with the other I as I⁻."
   ],
   [
    "Steps 1–2 repeat twice more (summarised)",
    "Each iodine makes the remaining α-H more acidic, so the next round is faster. The α-carbon ends with three I atoms."
   ],
   [
    "Step 3: OH⁻ adds to C=O",
    "Three iodines make the carbonyl carbon very positive. OH⁻ bonds to it, and the C=O π pair goes to O."
   ],
   [
    "Step 4: CI3⁻ leaves",
    "The O⁻ lone pair re-forms C=O and pushes out CI3⁻, which is a fairly stable carbanion because of the three I atoms."
   ],
   [
    "Step 5: proton transfer",
    "The CI3⁻ lone pair takes the H; the O–H bond pair stays on O as O⁻."
   ],
   [
    "Products: iodoform and ethanoate",
    "Yellow solid CHI3 comes out of solution. In NaOH the acid is present as its ion."
   ]
  ],
  "key": "Three α-iodinations, then OH⁻ removes CI3⁻. The acid has one carbon fewer than the ketone.",
  "beyond": [
   "Positive (yellow CHI3) for methyl ketones R–CO–CH3 and for ethanal, and also for alcohols that I2/NaOH oxidises to them: ethanol and R–CH(OH)–CH3.",
   "Not given by methanal, other aldehydes, or ketones without a CH3–C=O group (for example pentan-3-one). With R = aryl, as in acetophenone, the acid formed is benzoate."
  ]
 },
 "snar": {
  "title": "Nucleophilic aromatic substitution (SNAr)",
  "example": "Example: 1-chloro-4-nitrobenzene + OH⁻ (aqueous NaOH, heat)",
  "height": 3681,
  "steps": [
   [
    "Step 1 (slow): OH⁻ adds to the carbon bearing Cl",
    "OH⁻ bonds to the ring carbon that carries Cl. The ring loses its aromaticity: the C=C π pair moves onto the next ring carbon as a lone pair."
   ],
   [
    "The charge spreads onto the NO2 group",
    "Resonance: curved arrows show the electron movement from the left form to the right form. The charge ends up on the two O atoms of NO2. This is only possible with an electron-withdrawing group such as NO2 ortho or para to the attacked carbon."
   ],
   [
    "Step 2 (fast): Cl⁻ leaves",
    "The ring lone pair re-forms the C=C, and the C–Cl bond pair goes to Cl. The ring is aromatic again: 4-nitrophenol (drawn from the carbanion form of the intermediate)."
   ],
   [
    "Step 3: OH⁻ removes the O–H proton",
    "The phenol is acidic (the NO2 group helps), so excess OH⁻ takes its proton. This gives the phenoxide ion."
   ],
   [
    "Product: 4-nitrophenoxide ion",
    "Adding acid (H⁺) later gives 4-nitrophenol."
   ]
  ],
  "key": "Addition first (slow), then loss of Cl⁻. An ortho or para electron-withdrawing group holds the negative charge.",
  "beyond": [
   "An electron-withdrawing group ortho or para to Cl can activate the ring. NO2 is the example here; cyano or carbonyl groups can work too. Only then can the negative charge be shared with that group, and a meta group cannot do this. Chlorobenzene itself needs about 623 K and 300 atm (NCERT).",
   "Step 1 is usually the slow step, because it breaks the aromatic ring. There is no backside attack (SN​2) and no aryl cation (SN​1) here."
  ]
 },
 "hofmann-bromamide": {
  "title": "Hofmann bromamide degradation",
  "example": "Example: CH3CONH2 + Br2 + NaOH (aqueous)",
  "height": 3143,
  "steps": [
   [
    "Step 1: OH⁻ removes an N–H proton",
    "The N–H bond pair becomes a lone pair on N (the charge is shared with O)."
   ],
   [
    "Step 2: N attacks Br2",
    "The N lone pair bonds to one Br of Br–Br. The Br–Br bond pair leaves with the other Br as Br⁻."
   ],
   [
    "Step 3: OH⁻ removes the second N–H proton",
    "N-bromoamide has a more acidic N–H. OH⁻ removes it, again leaving a lone pair on N."
   ],
   [
    "Step 4 (slow): CH3 migrates to N as Br⁻ leaves",
    "Three arrows move together. The CH3 group moves with its bond pair from C to N, Br⁻ leaves with the N–Br pair, and the N lone pair makes the C=N bond. The product is the isocyanate CH3–N=C=O."
   ],
   [
    "Step 5: hydrolysis (summarised)",
    "OH⁻ adds to the N=C=O carbon, and CO2 is lost from the carbamate. In the basic solution CO2 is held as carbonate. Net: CH3NCO + 2 OH⁻ → CH3NH2 + CO32−."
   ],
   [
    "Product: methanamine (one carbon fewer)",
    "The C=O carbon is lost as carbonate, so the amine has one carbon fewer than the amide."
   ]
  ],
  "key": "The amide loses its C=O carbon: R–CONH2 → R–NH2.",
  "beyond": [
   "The migrating group keeps its configuration. If it is a chiral carbon, it moves with the bond pair without being freed, so the amine has the same arrangement (retention).",
   "Aromatic amides work too: benzamide gives aniline."
  ]
 },
 "kolbe-schmitt": {
  "title": "Kolbe–Schmitt reaction",
  "example": "Sodium phenoxide + CO2 (heat, pressure), then H⁺",
  "height": 2427,
  "steps": [
   [
    "Step 1: the ortho carbon attacks CO2",
    "O⁻ pushes electrons into the ring, and the ortho carbon uses them to bond to the carbon of CO2. The C=O π pair goes to O."
   ],
   [
    "Step 2: proton transfer restores aromaticity",
    "The ring C–H proton moves to the oxygen in quick steps, so no curved arrows are drawn. The ring is aromatic again."
   ],
   [
    "Step 3: acid protonates the carboxylate",
    "The carboxylate O⁻ takes H⁺ when acid is added."
   ],
   [
    "Product: salicylic acid (2-hydroxybenzoic acid)",
    ""
   ]
  ],
  "key": "Simplified mechanism: the ring carbon attacks CO2; the product is the ortho acid.",
  "beyond": [
   "Sodium phenoxide mainly gives the ortho product. The small Na⁺ ion is thought to hold CO2 close to the ortho carbon. Potassium phenoxide at higher temperature gives more para product (4-hydroxybenzoic acid).",
   "The phenoxide ion is used, not phenol, because O⁻ makes the ring a much stronger nucleophile, and CO2 is only a weak electrophile."
  ]
 },
 "diazotisation": {
  "title": "Diazotisation of aniline",
  "example": "Example: C6H5NH2 + NaNO2 / HCl, 273–278 K",
  "height": 2940,
  "steps": [
   [
    "Step 1: HNO2 is protonated",
    "NaNO2 and HCl give nitrous acid, HNO2. The acid puts H⁺ on its OH oxygen."
   ],
   [
    "Step 2: water leaves, NO⁺ forms",
    "The N–O bond pair goes to O, so water leaves. An O lone pair moves in, giving NO⁺ (O=N⁺ ↔ N≡O⁺), the electrophile."
   ],
   [
    "Step 3: the amine N attacks NO⁺",
    "The N lone pair of aniline bonds to the N of NO⁺. One N≡O π pair goes to O."
   ],
   [
    "Step 4: proton transfers (summarised)",
    "Two H⁺ move from N to O in quick steps, so no curved arrows are drawn. No atoms are lost."
   ],
   [
    "Step 5: water leaves",
    "The OH2⁺ group leaves with the N–O bond pair, and the lone pair on the N bonded to the ring forms the third N–N bond."
   ],
   [
    "Product: benzenediazonium ion",
    "It stays in solution as the chloride, C6H5N2⁺ Cl⁻."
   ]
  ],
  "key": "Amine N attacks NO⁺; after proton transfers, water leaves and N≡N⁺ forms.",
  "beyond": [
   "Keep it cold (273–278 K). Warmer, the benzenediazonium ion reacts with water to give phenol and N2 (NCERT).",
   "Aliphatic diazonium ions lose N2 at once and leave a carbocation, so primary aliphatic amines give mixtures (mainly alcohols, also alkenes), not a stable salt. The aryl ion lasts longer in the cold, which is usually explained by the ring electrons overlapping with N≡N⁺."
  ]
 },
 "carbylamine": {
  "title": "Carbylamine reaction",
  "example": "Example: CH3NH2 + CHCl3 + alcoholic KOH, heat",
  "height": 3088,
  "steps": [
   [
    "Step 1: dichlorocarbene forms (summarised)",
    "Same two steps as in the Reimer–Tiemann card: OH⁻ removes H⁺ from CHCl3 to give CCl3⁻, then Cl⁻ leaves. The carbene :CCl2 has only 6 electrons on C, so it is an electrophile."
   ],
   [
    "Step 2: the amine N attacks :CCl2",
    "The N lone pair bonds to the carbene carbon. The carbene’s own lone pair stays on C, so N becomes + and C becomes −."
   ],
   [
    "Step 3: proton transfer (summarised)",
    "One H⁺ moves from N to C in quick steps, so no curved arrows are drawn."
   ],
   [
    "Step 4: base removes HCl",
    "OH⁻ takes the N–H proton. The N–H pair forms C=N, and Cl⁻ leaves from carbon."
   ],
   [
    "Step 5: second loss of HCl (summarised)",
    "The same base removes H⁺ from C, and Cl⁻ leaves from the same carbon. The N lone pair joins C to form the triple bond."
   ],
   [
    "Product: methyl isocyanide (CH3–N≡C)",
    "N is bonded to CH3 (an isocyanide, not a nitrile). It has a very unpleasant smell."
   ]
  ],
  "key": "Only a 1° amine has the two N–H needed to lose two HCl.",
  "beyond": [
   "Only primary amines (aliphatic or aromatic) give it. Two H atoms on N are needed for the two losses of HCl, so 2° and 3° amines do not react.",
   "The product is an isocyanide R–N≡C (N bonded to R, C with a lone pair), not a nitrile R–C≡N. Its smell makes this a simple test for 1° amines."
  ]
 },
 "hvz": {
  "title": "Hell–Volhard–Zelinsky reaction",
  "example": "Example: CH3COOH + Br2 / red P, then H2O",
  "height": 3096,
  "steps": [
   [
    "Step 1: the acid becomes an acyl bromide (summarised)",
    "Red P and Br2 make PBr3, which swaps OH for Br: 3 R–COOH + PBr3 → 3 R–COBr + H3PO3."
   ],
   [
    "Step 2: the acyl bromide forms its enol (summarised)",
    "HBr catalyses this: H⁺ adds to the C=O oxygen, then Br⁻ takes H⁺ from the α-carbon. The equilibrium lies far to the left, but the small amount of enol reacts on."
   ],
   [
    "Step 3: the enol attacks Br2",
    "The enol C=C attacks Br of Br–Br, the Br–Br bond pair leaves as Br⁻, and an OH lone pair pushes in to make C=O⁺–H."
   ],
   [
    "Step 4: H⁺ is lost",
    "Br⁻ takes H⁺ from the O–H. The O–H bond pair becomes a lone pair, and the C=O is neutral again: BrCH2–COBr."
   ],
   [
    "Step 5: hydrolysis (summarised)",
    "Water adds to C=O and Br⁻ leaves, as in the hydrolysis of any acyl halide."
   ],
   [
    "Product: 2-bromoethanoic acid",
    "Br is on the α-carbon."
   ]
  ],
  "key": "Acyl bromide → enol → α-bromination → hydrolysis: Br ends up on the α-carbon.",
  "beyond": [
   "An α-H is needed, because the enol cannot form without one. So methanoic acid, benzoic acid and 2,2-dimethylpropanoic acid do not react.",
   "The acid itself enolises very slowly; the acyl bromide does so much faster. Only a little PBr3 is needed, because the α-bromo acyl bromide swaps its Br for OH with fresh acid (R–COOH + BrCH2COBr → BrCH2COOH + R–COBr) and the cycle continues."
  ]
 },
 "williamson": {
  "title": "Williamson ether synthesis",
  "example": "Sodium phenoxide + methyl iodide",
  "height": 1176,
  "steps": [
   [
    "Which carbon can oxygen attack?",
    "The phenoxide oxygen attacks the methyl carbon from behind. The C–I bond pair goes to iodine in the same step."
   ],
   [
    "Anisole forms in one step",
    "The ring keeps its original C–O bond. The new bond joins O to the methyl carbon."
   ]
  ],
  "key": "Use the methyl or primary partner as the halide.",
  "beyond": [
   "Reversing the partners fails. In iodobenzene the carbon bearing I is part of the aromatic ring and cannot undergo ordinary SN​2 attack."
  ]
 },
 "finkelstein": {
  "title": "Finkelstein exchange",
  "example": "Bromoethane + sodium iodide in dry acetone",
  "height": 1097,
  "steps": [
   [
    "Iodide displaces bromide",
    "I⁻ attacks the CH2 bearing Br. Bond formation and departure of Br⁻ occur together."
   ],
   [
    "The salt separates",
    "Sodium bromide precipitates in dry acetone. Removing bromide favours the forward reaction."
   ]
  ],
  "key": "The solvent helps drive this reversible exchange.",
  "beyond": [
   "A stereocentre at the reacting carbon would invert. The CH2 in bromoethane has two identical H atoms."
  ]
 },
 "nitrile-extension": {
  "title": "Adding a carbon with cyanide",
  "example": "Bromoethane + KCN in ethanol",
  "height": 1097,
  "steps": [
   [
    "The carbon end attacks",
    "Carbon donates its lone pair to the CH2 bearing Br. The C–Br pair moves to Br."
   ],
   [
    "Propanenitrile",
    "Count from the nitrile carbon. The starting chain had two carbons and the product has three."
   ]
  ],
  "key": "The carbon of CN⁻ becomes carbon 1.",
  "beyond": [
   "Cyanide can react at either end. Silver cyanide often favours attack through N, giving an isocyanide."
  ]
 },
 "methyl-hydrolysis": {
  "title": "Hydrolysis of methyl chloride",
  "example": "CH3Cl + aqueous NaOH",
  "height": 984,
  "steps": [
   [
    "Backside attack at methyl carbon",
    "An oxygen lone pair forms the C–O bond while the C–Cl bond pair goes to chlorine."
   ],
   [
    "Methanol",
    "The attacking OH⁻ already carries H. Its oxygen becomes neutral on forming the second bond."
   ]
  ],
  "key": "There is no methyl carbocation intermediate.",
  "beyond": [
   "Methyl chloride has no neighbouring carbon, so elimination of a β-H is impossible."
  ]
 },
 "ammonolysis": {
  "title": "Ammonolysis of a haloalkane",
  "example": "Bromoethane + excess alcoholic ammonia",
  "height": 1548,
  "steps": [
   [
    "Ammonia attacks carbon",
    "The N lone pair makes a fourth bond. Nitrogen now carries a positive charge and Br⁻ leaves."
   ],
   [
    "Proton exchange in excess ammonia",
    "A second NH3 can take H⁺ from ethylammonium. The N–H pair returns to the ethylamine nitrogen. This step is reversible. Br⁻ is a spectator."
   ],
   [
    "Ethylamine and ammonium bromide",
    "These species are in equilibrium with ethylammonium bromide and ammonia. A later NaOH workup releases free ethylamine from its salt."
   ]
  ],
  "key": "Excess ammonia favours the primary amine.",
  "beyond": [
   "The product still has an N lone pair, so it can react with more haloalkane."
  ]
 },
 "quaternisation": {
  "title": "Quaternisation of an amine",
  "example": "Trimethylamine + methyl iodide",
  "height": 1017,
  "steps": [
   [
    "One more methyl group attaches",
    "The nitrogen lone pair attacks methyl carbon as I⁻ leaves."
   ],
   [
    "Tetramethylammonium iodide",
    "Nitrogen has four C–N bonds. There is no N–H bond from which a base could remove a proton."
   ]
  ],
  "key": "Alkylation stops at the quaternary salt.",
  "beyond": [
   "Compare this with protonated trimethylamine. That ion has an N–H bond and reacts with OH⁻ to regenerate the amine."
  ]
 },
 "anisole-cleavage": {
  "title": "Cleaving anisole with HI",
  "example": "Anisole + hot HI",
  "height": 1424,
  "steps": [
   [
    "Protonate the ether oxygen",
    "The oxygen lone pair takes H from HI. The H–I pair goes to iodine."
   ],
   [
    "Iodide attacks the methyl group",
    "The methyl C–O pair returns to oxygen. The aryl C–O bond stays intact."
   ],
   [
    "Phenol and methyl iodide",
    "The original ether oxygen stays with the ring."
   ]
  ],
  "key": "Find the carbon accessible to SN​2 attack.",
  "beyond": [
   "In the Williamson synthesis of anisole, phenoxide attacks the same methyl carbon in methyl iodide."
  ]
 },
 "phenoxide": {
  "title": "Making phenoxide",
  "example": "Phenol + aqueous NaOH",
  "height": 1132,
  "steps": [
   [
    "Follow the proton",
    "In aqueous NaOH, OH⁻ takes the phenolic H to form H2O. The O–H pair stays on the oxygen bonded to the ring. The separate sodium metal route gives phenoxide and H2 gas."
   ],
   [
    "Phenoxide",
    "Only the reacting species are shown. Spectator ions remain in solution."
   ]
  ],
  "key": "The phenoxide charge is shared with the ring.",
  "beyond": [
   "Ethanol gives very little ethoxide with aqueous NaOH. Its conjugate base lacks this resonance stabilisation."
  ]
 },
 "phenol-recovery": {
  "title": "Recovering phenol",
  "example": "Sodium phenoxide + dilute acid",
  "height": 1064,
  "steps": [
   [
    "Follow the proton",
    "Phenoxide takes a proton from hydronium. The O–H pair returns to the water oxygen."
   ],
   [
    "Phenol",
    "Only the reacting species are shown. Spectator ions remain in solution."
   ]
  ],
  "key": "Acidification regenerates neutral phenol.",
  "beyond": [
   "The equilibrium depends on pH. At a pH well below the pKa of phenol (about 10), the neutral form predominates."
  ]
 },
 "amine-salt": {
  "title": "Protonating an amine",
  "example": "Ethylamine + dilute hydrochloric acid",
  "height": 1099,
  "steps": [
   [
    "Follow the proton",
    "Nitrogen donates its lone pair to H. The hydronium O–H pair returns to oxygen."
   ],
   [
    "Ethylammonium ion",
    "Only the reacting species are shown. Spectator ions remain in solution."
   ]
  ],
  "key": "A fourth bond gives N a positive charge. Water surrounds and stabilises the ion.",
  "beyond": [
   "Ethylamine already dissolves in water. Protonation helps extract less soluble amines into aqueous acid."
  ]
 },
 "free-amine": {
  "title": "Recovering a free amine",
  "example": "Ethylammonium chloride + aqueous NaOH",
  "height": 1064,
  "steps": [
   [
    "Follow the proton",
    "Hydroxide takes one N-bound H. The N–H bond pair returns to nitrogen."
   ],
   [
    "Ethylamine",
    "Only the reacting species are shown. Spectator ions remain in solution."
   ]
  ],
  "key": "The free amine regains its lone pair.",
  "beyond": [
   "A quaternary ammonium ion has no N–H bond, so this method cannot regenerate a tertiary amine from it."
  ]
 },
 "grignard-quench": {
  "title": "Why Grignard reagents need dry ether",
  "example": "Methylmagnesium bromide + water",
  "height": 1063,
  "steps": [
   [
    "The C–Mg bond supplies the pair",
    "Carbon takes a proton from water. The O–H pair stays on oxygen."
   ],
   [
    "Methane",
    "The hydroxide associates with magnesium. The organic group has gained H."
   ]
  ],
  "key": "Water consumes the reagent before C–C bond formation.",
  "beyond": [
   "D2O gives CH3D instead. This labels the carbon that was bonded to magnesium."
  ]
 },
 "grignard-co2": {
  "title": "Adding one carbon with CO2",
  "example": "CH3MgBr + dry ice in dry ether, then acid",
  "height": 1507,
  "steps": [
   [
    "Make a new carbon–carbon bond",
    "The C–Mg pair attacks the central carbon. One C=O pair moves to oxygen."
   ],
   [
    "Protonate the carboxylate",
    "Acid is added after the new bond forms. The negatively charged oxygen takes H from hydronium. The magnesium counterion is omitted."
   ],
   [
    "Ethanoic acid",
    "The carbon of CO2 becomes the carboxyl carbon."
   ]
  ],
  "key": "Add CO2 first and aqueous acid last.",
  "beyond": [
   "Reversing the order gives methane because the reagent takes a proton before it can attack CO2."
  ]
 },
 "bisulfite": {
  "title": "Bisulfite addition",
  "example": "Ethanal + aqueous sodium hydrogensulfite",
  "height": 1697,
  "steps": [
   [
    "Sulfur attacks carbonyl carbon",
    "Sulfur donates its lone pair. The C=O pair moves onto oxygen. This reversible addition is shown using HSO3⁻."
   ],
   [
    "Proton transfer in water",
    "The alkoxide gains H and the sulfur-bound OH loses H. The intermediate has two negative charges and one positive charge. Proton transfer in water is summarised."
   ],
   [
    "Hydroxysulfonate",
    "The new bond joins carbon to sulfur. Sodium is the counterion."
   ]
  ],
  "key": "The carbonyl oxygen becomes the alcohol oxygen.",
  "beyond": [
   "Many aldehydes give crystalline adducts. Reversing the addition can recover the carbonyl compound."
  ]
 },
 "acyl-hydrolysis": {
  "title": "Acyl chloride hydrolysis",
  "example": "Ethanoyl chloride + excess water",
  "height": 2113,
  "steps": [
   [
    "Addition to the carbonyl",
    "The O lone pair attacks carbon. The C=O π pair moves to oxygen, forming a tetrahedral intermediate."
   ],
   [
    "Re-form the carbonyl",
    "The oxygen lone pair restores C=O. The bond to the leaving group breaks, releasing Cl⁻."
   ],
   [
    "Proton transfer",
    "H2O takes a proton from the positively charged O. The bond pair stays on O. This is one possible order of proton transfers."
   ],
   [
    "Ethanoic acid",
    "The original carbonyl oxygen is shown returning to C=O in this pathway."
   ]
  ],
  "key": "Water acts first as a nucleophile and then as a base.",
  "beyond": [
   "Acyl chlorides react readily because the carbonyl carbon is electrophilic and chloride can leave."
  ]
 },
 "anhydride-hydrolysis": {
  "title": "Anhydride hydrolysis",
  "example": "Ethanoic anhydride + water",
  "height": 2113,
  "steps": [
   [
    "Addition to the carbonyl",
    "The O lone pair attacks carbon. The C=O π pair moves to oxygen, forming a tetrahedral intermediate."
   ],
   [
    "Re-form the carbonyl",
    "The oxygen lone pair restores C=O. The bond to the leaving group breaks, releasing CH3COO⁻."
   ],
   [
    "Proton transfer",
    "Acetate takes a proton from the positively charged O. The bond pair stays on O. This is one possible order of proton transfers."
   ],
   [
    "Two ethanoic acid molecules",
    "The original carbonyl oxygen is shown returning to C=O in this pathway."
   ]
  ],
  "key": "One acid comes from each half of the anhydride.",
  "beyond": [
   "Either carbonyl of this symmetrical anhydride gives the same products."
  ]
 },
 "saponification": {
  "title": "Saponification",
  "example": "Methyl ethanoate + aqueous NaOH, heat",
  "height": 2113,
  "steps": [
   [
    "Addition to the carbonyl",
    "The O lone pair attacks carbon. The C=O π pair moves to oxygen, forming a tetrahedral intermediate."
   ],
   [
    "Re-form the carbonyl",
    "The oxygen lone pair restores C=O. The bond to the leaving group breaks, releasing CH3O⁻."
   ],
   [
    "Proton transfer",
    "Methoxide takes a proton from the acid. The bond pair stays on O. This is one possible order of proton transfers."
   ],
   [
    "Ethanoate and methanol",
    "The original carbonyl oxygen is shown returning to C=O in this pathway."
   ]
  ],
  "key": "Proton transfer traps the product as a carboxylate.",
  "beyond": [
   "Acid workup gives ethanoic acid. Without that workup, write the salt."
  ]
 },
 "acyl-alcoholysis": {
  "title": "Making an ester from an acyl chloride",
  "example": "Ethanoyl chloride + methanol, pyridine",
  "height": 2157,
  "steps": [
   [
    "Addition to the carbonyl",
    "The O lone pair attacks carbon. The C=O π pair moves to oxygen, forming a tetrahedral intermediate."
   ],
   [
    "Re-form the carbonyl",
    "The oxygen lone pair restores C=O. The bond to the leaving group breaks, releasing Cl⁻."
   ],
   [
    "Proton transfer",
    "Pyridine takes a proton from the positively charged O. The bond pair stays on O. This is one possible order of proton transfers."
   ],
   [
    "Methyl ethanoate",
    "The original carbonyl oxygen is shown returning to C=O in this pathway."
   ]
  ],
  "key": "Methanol supplies the single-bonded ester oxygen.",
  "beyond": [
   "Pyridine captures acid. The drawing shows the direct alcohol attack pathway."
  ]
 },
 "acyl-ammonia": {
  "title": "Making an amide with ammonia",
  "example": "Ethanoyl chloride + excess ammonia",
  "height": 2113,
  "steps": [
   [
    "Addition to the carbonyl",
    "The N lone pair attacks carbon. The C=O π pair moves to oxygen, forming a tetrahedral intermediate."
   ],
   [
    "Re-form the carbonyl",
    "The oxygen lone pair restores C=O. The bond to the leaving group breaks, releasing Cl⁻."
   ],
   [
    "Proton transfer",
    "Ammonia takes a proton from the positively charged N. The bond pair stays on N. This is one possible order of proton transfers."
   ],
   [
    "Ethanamide",
    "The original carbonyl oxygen is shown returning to C=O in this pathway."
   ]
  ],
  "key": "Two ammonia molecules serve different roles.",
  "beyond": [
   "One nitrogen enters the amide. The other appears in ammonium chloride."
  ]
 },
 "acyl-amine": {
  "title": "Acylating a primary amine",
  "example": "Ethanoyl chloride + excess methylamine",
  "height": 2250,
  "steps": [
   [
    "Addition to the carbonyl",
    "The N lone pair attacks carbon. The C=O π pair moves to oxygen, forming a tetrahedral intermediate."
   ],
   [
    "Re-form the carbonyl",
    "The oxygen lone pair restores C=O. The bond to the leaving group breaks, releasing Cl⁻. With an acid anhydride, a carboxylate (RCOO⁻) leaves instead."
   ],
   [
    "Proton transfer",
    "Methylamine takes a proton from the positively charged N. The bond pair stays on N. Excess methylamine traps HCl here. With an acid chloride, pyridine can serve the same role, forming pyridinium chloride."
   ],
   [
    "N-methylethanamide",
    "The original carbonyl oxygen is shown returning to C=O in this pathway."
   ]
  ],
  "key": "The amine makes a new C–N bond at the acyl carbon.",
  "beyond": [
   "The product is less basic than methylamine because its lone pair can delocalise into C=O."
  ]
 }
};
