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
  "height": 2641,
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
    "Step 5: NaOH hydrolyses CHCl2 to CHO",
    "Net hydrolysis of the dichloromethyl group gives the formyl group. The individual hydrolysis steps are omitted."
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
 }
};
