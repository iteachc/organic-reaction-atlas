import {class11Notes, sharedHydrocarbonPages} from './ncert-class11.mjs';

export const chapters = {
  6: 'Haloalkanes and Haloarenes',
  7: 'Alcohols, Phenols and Ethers',
  8: 'Aldehydes, Ketones and Carboxylic Acids',
  9: 'Amines',
  10: 'Biomolecules',
  12: 'Organic Chemistry – Some Basic Principles and Techniques',
  13: 'Hydrocarbons'
};
// Use distinct Atlas IDs because both books have chapters numbered 8 and 9.
export const class11ChapterIds = [12, 13];
export const class12ChapterIds = [6, 7, 8, 9, 10];

export function chapterUrl(chapter) {
  const code = chapter === 12 ? 'kech202' : chapter === 13 ? 'kech203' : 'lech20' + (chapter - 5);
  return 'https://ncert.nic.in/textbook/pdf/' + code + '.pdf';
}

export function chapterLabel(chapter) {
  return class11ChapterIds.includes(chapter) ? 'Class 11 · ' + chapters[chapter] : chapters[chapter];
}

export function reactionIsInChapter(reaction, chapter) {
  return reaction.chapter === chapter ||
    (chapter === 13 && (reaction.class11 || Object.hasOwn(sharedHydrocarbonPages, reaction.id)));
}

export function reactionCitation(reaction, selectedChapter) {
  const chapter = reaction.class11 || (selectedChapter === 13 && reactionIsInChapter(reaction, 13))
    ? 13 : reaction.chapter;
  const page = chapter === 13 && reaction.chapter !== 13
    ? sharedHydrocarbonPages[reaction.id] : reaction.page;
  return {chapter, url: chapterUrl(chapter) + (page ? '#page=' + page : '')};
}

export const coverageNotes = [
  ...class11Notes,
  {
    "chapter": 6,
    "page": 6,
    "ref": "§6.4.1",
    "kind": "Reagents",
    "title": "Choosing a reagent for ROH → RX",
    "points": [
      {
        "text": "SOCl2 releases SO2 and HCl."
      },
      {
        "text": "For HCl, primary and secondary alcohols need ZnCl2; tertiary alcohols react readily with concentrated HCl at room temperature."
      },
      {
        "text": "For RBr use 48% HBr, NaBr/H2SO4 or PBr3."
      },
      {
        "text": "For RI use NaI/KI and 95% H3PO4, or generate PI3 from red P and I2."
      },
      {
        "text": "Sulfuric acid oxidises HI to I2."
      },
      {
        "text": "Phenolic C–O does not undergo this substitution."
      }
    ],
    "compound": "alc1"
  },
  {
    "chapter": 6,
    "page": 7,
    "ref": "§6.4.2–6.4.3",
    "kind": "Selectivity",
    "title": "Halogenation, addition and halogen exchange",
    "points": [
      {
        "text": "UV chlorination/bromination of alkanes often yields isomeric mono- and polyhalides."
      },
      {
        "text": "HX addition is normally Markovnikov."
      },
      {
        "text": "Peroxide reverses orientation only for HBr."
      },
      {
        "text": "Br2 in CCl4 gives a vicinal dibromide and decolourises."
      },
      {
        "text": "NaI/dry acetone precipitates NaCl or NaBr."
      },
      {
        "text": "Swarts uses AgF, Hg2F2, CoF2 or SbF3."
      }
    ],
    "compound": "halo"
  },
  {
    "chapter": 6,
    "page": 9,
    "ref": "Example 6.4 and Intext 6.5",
    "kind": "Worked products",
    "title": "Ring versus side-chain reaction",
    "points": [
      {
        "label": "HX addition",
        "text": "Protonation favours the more stable carbocation, often benzylic in an aryl-substituted alkene."
      },
      {
        "label": "HBr + peroxide",
        "text": "In styrene, Br adds to the carbon farther from the benzene ring."
      },
      {
        "label": "HCl + hydroxybenzyl alcohol",
        "text": "Cl replaces the benzylic OH. The phenolic OH stays on the ring."
      },
      {
        "label": "Cl2 or Br2 + light",
        "text": "Radical substitution favours the side chain of an alkylbenzene."
      },
      {
        "label": "Cl2/FeCl3 or Br2/FeBr3",
        "text": "Electrophilic substitution takes place on the ring."
      }
    ],
    "compound": "alkene"
  },
  {
    "chapter": 6,
    "page": 12,
    "ref": "Table 6.4",
    "kind": "Reagent inventory",
    "title": "All 14 alkyl-halide substitution rows",
    "points": [
      {
        "label": "HO⁻",
        "text": "Alcohol"
      },
      {
        "label": "H2O",
        "text": "Alcohol"
      },
      {
        "label": "R′O⁻",
        "text": "Ether"
      },
      {
        "label": "I⁻",
        "text": "Iodide"
      },
      {
        "label": "NH3",
        "text": "Primary amine"
      },
      {
        "label": "R′NH2",
        "text": "Secondary amine"
      },
      {
        "label": "R′R″NH",
        "text": "Tertiary amine"
      },
      {
        "label": "KCN",
        "text": "Nitrile"
      },
      {
        "label": "AgCN",
        "text": "Isocyanide"
      },
      {
        "label": "KNO2",
        "text": "Alkyl nitrite"
      },
      {
        "label": "AgNO2",
        "text": "Nitroalkane"
      },
      {
        "label": "R′COOAg",
        "text": "Ester"
      },
      {
        "label": "LiAlH4",
        "text": "Alkane (RH)"
      },
      {
        "label": "R′⁻ organometallic",
        "text": "Coupled product (RR′)"
      },
      {
        "label": "Watch for",
        "text": "Substrate and competing reactions can change the outcome."
      }
    ],
    "compound": "halo"
  },
  {
    "chapter": 6,
    "page": 13,
    "ref": "§6.7.1; Table 6.4",
    "kind": "Mechanism",
    "title": "SN2 versus SN1, including stereochemistry",
    "points": [
      {
        "text": "SN2 depends on both reactants, proceeds by backside attack, and inverts a reacting stereocentre."
      },
      {
        "text": "Methyl and primary substrates are favoured; crowding at the β-carbon can slow SN2."
      },
      {
        "text": "SN1 starts with rate-determining carbocation formation and is favoured by tertiary or resonance-stabilised substrates."
      },
      {
        "text": "Attack from both sides gives racemisation in the NCERT model."
      },
      {
        "text": "A remote stereocentre can retain configuration even if the sign of optical rotation changes."
      }
    ],
    "compound": "halo"
  },
  {
    "chapter": 6,
    "page": 21,
    "ref": "§6.7.1; Ex. 6.10, 6.20",
    "kind": "Selectivity",
    "title": "Aqueous versus alcoholic KOH",
    "points": [
      {
        "label": "Aqueous KOH",
        "text": "Favours substitution."
      },
      {
        "label": "Hot alcoholic KOH",
        "text": "Favours β-elimination when β-H is available."
      },
      {
        "label": "Major alkene",
        "text": "Often the more substituted one (Saytzeff). A bulky base can change the distribution."
      },
      {
        "label": "Exercise 6.10",
        "text": "Major products are 1-methylcyclohexene, 2-methylbut-2-ene and 3,4,4-trimethylpent-2-ene, respectively."
      }
    ],
    "compound": "halo"
  },
  {
    "chapter": 6,
    "page": 23,
    "ref": "§6.7.1–6.7.2",
    "kind": "Special cases",
    "title": "Grignard moisture and sodium-coupling limits",
    "points": [
      {
        "text": "Prepare RMgX with Mg in dry ether."
      },
      {
        "text": "Water, alcohol and other suitable proton donors convert it to RH."
      },
      {
        "text": "Na/dry ether couples two alkyl halides (Wurtz), two aryl halides (Fittig), or aryl and alkyl halides (Wurtz–Fittig)."
      },
      {
        "text": "Mixed alkyl partners can produce a mixture."
      }
    ],
    "compound": "mg"
  },
  {
    "chapter": 6,
    "page": 24,
    "ref": "§6.7.2",
    "kind": "Special cases",
    "title": "Dow and nitro-activated aromatic substitution",
    "points": [
      {
        "text": "Chlorobenzene needs NaOH at 623 K and 300 atm, then acid."
      },
      {
        "text": "The figures show p-nitrochlorobenzene reacting at 443 K and 2,4-dinitrochlorobenzene at 368 K, then acidification."
      },
      {
        "text": "Nitro at ortho or para stabilises the anionic intermediate; meta nitro cannot stabilise it in the same way."
      }
    ],
    "compound": "chlorobenzene"
  },
  {
    "chapter": 6,
    "page": 26,
    "ref": "§6.5; §6.7.2",
    "kind": "Conditions",
    "title": "Halobenzene ring substitution",
    "points": [
      {
        "text": "Halogen deactivates the ring but directs ortho/para."
      },
      {
        "text": "The chlorobenzene figures give para-major chlorination (Cl2/FeCl3), nitration (HNO3/H2SO4), sulphonation (concentrated H2SO4, heat), and alkylation/acylation (anhydrous AlCl3)."
      },
      {
        "text": "Direct ring iodination uses an oxidant to remove HI; textbook fluorination is achieved through diazonium chemistry."
      }
    ],
    "compound": "chlorobenzene"
  },
  {
    "chapter": 6,
    "page": 29,
    "ref": "§6.8",
    "kind": "Special cases",
    "title": "Polyhalogen-compound reaction facts",
    "points": [
      {
        "text": "Chloroform slowly oxidises in air and light to COCl2; the textbook explains dark, closed storage."
      },
      {
        "text": "Freon-12 is linked to Swarts exchange of CCl4."
      },
      {
        "text": "Iodoform’s historical antiseptic effect came from released iodine."
      },
      {
        "text": "The other text on CH2Cl2, CCl4 and DDT concerns uses and environmental effects."
      }
    ],
    "compound": "chloroform"
  },
  {
    "chapter": 6,
    "page": 32,
    "ref": "Ex. 6.11",
    "kind": "Worked routes",
    "title": "Alkynes and alkene repositioning",
    "points": [
      {
        "text": "Ethanol → bromoethane (HBr) → but-1-yne (NaC≡CH); prepare sodium acetylide from ethyne with NaNH2."
      },
      {
        "text": "Ethane → bromoethane (Br2/light) → ethene (alc. KOH) → 1,2-dibromoethane (Br2) → bromoethene (one elimination)."
      },
      {
        "text": "Propene → vic-dibromide → propyne (double elimination; strong base then water)."
      },
      {
        "text": "But-1-ene → 2-bromobutane (HBr) → predominantly but-2-ene (alc. KOH)."
      }
    ],
    "compound": "alkene"
  },
  {
    "chapter": 6,
    "page": 32,
    "ref": "Ex. 6.11",
    "kind": "Worked routes",
    "title": "Nitroalkane, fluoroalkane, ketone and coupling routes",
    "points": [
      {
        "text": "Propene → 1-bromopropane (HBr/peroxide) → 1-nitropropane (AgNO2)."
      },
      {
        "text": "Toluene → benzyl chloride (Cl2/light) → benzyl alcohol (aq. KOH)."
      },
      {
        "text": "Ethanol → ethyl chloride (SOCl2) → ethyl fluoride (AgF)."
      },
      {
        "text": "Bromomethane → ethanenitrile (KCN) → acetone (CH3MgBr, then H3O⁺)."
      },
      {
        "text": "1-Chlorobutane → n-octane by Wurtz."
      },
      {
        "text": "Benzene → bromobenzene (Br2/Fe) → biphenyl by Fittig."
      }
    ],
    "compound": "halo"
  },
  {
    "chapter": 6,
    "page": 32,
    "ref": "Ex. 6.7; 6.14–6.22",
    "kind": "Worked cases",
    "title": "Specific haloalkane cases",
    "points": [
      {
        "text": "For 1-iodobutane start from butan-1-ol with HI, from 1-chlorobutane with NaI/acetone, or from but-1-ene via 1-bromobutane (HBr/peroxide), then NaI."
      },
      {
        "text": "For 6.14, the primary chloride gives iodide with NaI; tert-butyl bromide gives tert-butanol in water or 2-methylpropene under hot alcoholic base."
      },
      {
        "text": "2-Bromobutane + aqueous NaOH gives butan-2-ol; ethyl bromide + KCN gives propanenitrile; ethyl chloride + phenoxide gives phenetole; 1-propanol + SOCl2 gives 1-chloropropane; HX additions follow Markovnikov."
      },
      {
        "text": "The 6.21 starting isomer is isobutyl bromide, giving 2-methylpropene, tert-butyl bromide, and 2,5-dimethylhexane."
      }
    ],
    "compound": "halo"
  },
  {
    "chapter": 6,
    "page": 33,
    "ref": "Ex. 6.19",
    "kind": "Worked routes",
    "title": "Carbon extension, functional swaps and carbon skeletons",
    "points": [
      {
        "text": "Benzyl alcohol → benzyl chloride → phenylacetonitrile → phenylacetic acid."
      },
      {
        "text": "Ethanol → bromoethane → propanenitrile; ethyl chloride → propanenitrile → propanoic acid."
      },
      {
        "text": "2-Chlorobutane couples to 3,4-dimethylhexane; chloroethane couples to butane."
      },
      {
        "text": "Benzene → bromobenzene → separate p-bromonitrobenzene after nitration."
      },
      {
        "text": "Aniline → diazonium chloride → chlorobenzene (CuCl), or aniline → phenyl isocyanide (CHCl3/alc. KOH)."
      }
    ],
    "compound": "halo"
  },
  {
    "chapter": 6,
    "page": 33,
    "ref": "Ex. 6.19",
    "kind": "Worked routes",
    "title": "Position changes and product selection",
    "points": [
      {
        "text": "Use elimination to the alkene, then add HBr with peroxide for a primary bromide or without peroxide for the Markovnikov product."
      },
      {
        "text": "This handles interconversion of 1-/2-bromopropane and tert-/isobutyl bromide."
      },
      {
        "text": "2-Chloropropane → propene → propan-1-ol (hydroboration)."
      },
      {
        "text": "Chlorobenzene → p-nitrochlorobenzene (separate para) → p-nitrophenol (NaOH, then acid)."
      },
      {
        "text": "Propan-2-ol gives iodoform with I2/NaOH; 2-methylpropene + HCl gives tert-butyl chloride."
      }
    ],
    "compound": "halo"
  },
  {
    "chapter": 7,
    "page": 7,
    "ref": "§7.4.1",
    "kind": "Mechanism",
    "title": "Hydration and hydroboration",
    "points": [
      {
        "text": "Acid hydration proceeds via protonation, water attack and deprotonation."
      },
      {
        "text": "Hydroboration uses BH3 (often BH3·THF), then H2O2/OH⁻; OH ends up on the less substituted carbon and addition is syn."
      },
      {
        "text": "In Grignard additions, HCHO gives 1°, other aldehydes 2°, and ketones 3° alcohols after acidic workup."
      }
    ],
    "compound": "alkene"
  },
  {
    "chapter": 7,
    "page": 11,
    "ref": "§7.4.2; Ex. 7.9–7.12",
    "kind": "Reagents",
    "title": "Four ways to make phenol",
    "points": [
      {
        "label": "Chlorobenzene",
        "text": "NaOH at 623 K and 300 atm, then acidify."
      },
      {
        "label": "Benzenesulphonic acid",
        "text": "Fuse with NaOH, then acidify. Benzene sulphonation uses oleum. The exercise supplies concentrated H2SO4."
      },
      {
        "label": "Diazonium salt",
        "text": "Warm with water."
      },
      {
        "label": "Cumene",
        "text": "Oxidise with air, then cleave with acid. Acetone is the co-product."
      }
    ],
    "compound": "phenol"
  },
  {
    "chapter": 7,
    "page": 13,
    "ref": "§7.4.4(a); Ex. 7.14–7.15",
    "kind": "Acidity tests",
    "title": "Alcohol, phenol and carboxylic acid",
    "points": [
      {
        "text": "Na metal reacts with both alcohols and phenols and evolves H2."
      },
      {
        "text": "Phenol also reacts with aqueous NaOH while an ordinary alcohol does not."
      },
      {
        "text": "NaHCO3 releases CO2 with ordinary carboxylic acids; ordinary phenol does not give that result."
      },
      {
        "text": "Nitro substituents increase phenol acidity; methoxy substitution generally decreases it in the textbook comparison."
      }
    ],
    "compound": "phenol"
  },
  {
    "chapter": 7,
    "page": 16,
    "ref": "§7.4.4(a)",
    "kind": "Reagents",
    "title": "Esterification and aspirin",
    "points": [
      {
        "text": "Alcohols/phenols can be acylated with RCOOH, (RCO)2O or RCOCl."
      },
      {
        "text": "The textbook uses catalytic acid for acid/anhydride and pyridine for acid chloride; pyridine neutralises HCl."
      },
      {
        "text": "Acetic anhydride acetylates the phenolic OH in salicylic acid to give aspirin."
      }
    ],
    "compound": "salicylic"
  },
  {
    "chapter": 7,
    "page": 17,
    "ref": "Ex. 7.19",
    "kind": "Mechanism",
    "title": "Ethanol dehydration to ethene",
    "points": [
      {
        "text": "Heat ethanol with concentrated H2SO4 at 443 K."
      },
      {
        "text": "These are the three steps as shown in NCERT §7.4.4."
      }
    ],
    "compound": "etoh"
  },
  {
    "chapter": 7,
    "page": 16,
    "ref": "§7.4.4(b); Ex. 7.33",
    "kind": "Mechanisms",
    "title": "Lucas, dehydration and rearrangement",
    "points": [
      {
        "text": "Lucas reagent is concentrated HCl/ZnCl2."
      },
      {
        "text": "Tertiary alcohols cloud immediately, secondary more slowly, and primary show no turbidity at room temperature."
      },
      {
        "text": "Ethanol gives ethene at 443 K with H2SO4; at 413 K it favours diethyl ether."
      },
      {
        "text": "NCERT shows propan-2-ol with 85% H3PO4 at 440 K and 2-methylpropan-2-ol with 20% H3PO4 at 358 K."
      },
      {
        "text": "Anhydrous ZnCl2 and alumina are also listed as dehydration agents."
      },
      {
        "text": "A 1,2-hydride shift during HBr treatment of 3-methylbutan-2-ol gives 2-bromo-2-methylbutane."
      }
    ],
    "compound": "alc1"
  },
  {
    "chapter": 7,
    "page": 18,
    "ref": "§7.4.4(b); Ex. 7.17, 7.21",
    "kind": "Special cases",
    "title": "Oxidation and dehydrogenation of alcohols",
    "points": [
      {
        "text": "PCC or anhydrous CrO3 stops primary alcohols at aldehydes."
      },
      {
        "text": "Strong acidified KMnO4 gives acids; alkaline oxidant gives a carboxylate before acidification."
      },
      {
        "text": "Secondary alcohols give ketones; strong hot oxidation can cleave tertiary alcohols."
      },
      {
        "text": "Over Cu at 573 K, primary and secondary vapours lose H2; tertiary vapours dehydrate."
      }
    ],
    "compound": "alc1"
  },
  {
    "chapter": 7,
    "page": 19,
    "ref": "§7.4.4(c); Example 7.5",
    "kind": "Selectivity",
    "title": "Phenol nitration and bromination conditions",
    "points": [
      {
        "text": "Dilute HNO3 at 298 K gives o-/p-nitrophenols."
      },
      {
        "text": "The ortho isomer is steam volatile because of intramolecular hydrogen bonding."
      },
      {
        "text": "Conc. HNO3 directly gives picric acid in poor yield; phenol-2,4-disulphonation with H2SO4 before HNO3 is the textbook alternative."
      },
      {
        "text": "Bromine water gives white 2,4,6-tribromophenol; low-temperature Br2 in CS2 or CHCl3 favours mono-bromination."
      }
    ],
    "compound": "phenol"
  },
  {
    "chapter": 7,
    "page": 21,
    "ref": "§7.4.4(c); Ex. 7.18",
    "kind": "Named reactions",
    "title": "Kolbe, Reimer–Tiemann, zinc and quinone",
    "points": [
      {
        "text": "Sodium phenoxide + CO2 followed by acid yields mainly salicylic acid."
      },
      {
        "text": "CHCl3/NaOH then acidic workup gives mainly salicylaldehyde."
      },
      {
        "text": "Heating phenol with Zn dust gives benzene."
      },
      {
        "text": "Acidified dichromate/chromic acid gives p-benzoquinone."
      },
      {
        "text": "Phenol Kolbe carboxylation is distinct from Kolbe electrolysis of carboxylates."
      }
    ],
    "compound": "phenol"
  },
  {
    "chapter": 7,
    "page": 22,
    "ref": "§7.5",
    "kind": "Industrial examples",
    "title": "Methanol synthesis and ethanol fermentation",
    "points": [
      {
        "text": "Methanol: CO + 2 H2 over ZnO/Cr2O3 at 573–673 K and 200–300 atm."
      },
      {
        "text": "Invertase turns sucrose into glucose and fructose; zymase converts the sugars into ethanol and CO2 under anaerobic conditions."
      }
    ],
    "compound": "syngas"
  },
  {
    "chapter": 7,
    "page": 25,
    "ref": "§7.6.1–7.6.3; Intext 7.10–7.12",
    "kind": "Selectivity",
    "title": "Williamson synthesis and which bond HI cleaves",
    "points": [
      {
        "text": "Use an alkoxide with the least hindered suitable halide in SN2; tertiary halides favour elimination, so make methyl tert-butyl ether from methyliodide and tert-butoxide."
      },
      {
        "text": "For aryl ethers use phenoxide plus an alkyl halide rather than SN2 at an aryl halide."
      },
      {
        "text": "HI/HBr attack the less hindered alkyl end; a tertiary group can instead form the halide by SN1."
      },
      {
        "text": "Excess hot HI can halogenate an alcohol co-product."
      },
      {
        "text": "In anisole I⁻ attacks Me and phenol remains."
      }
    ],
    "compound": "ether"
  },
  {
    "chapter": 7,
    "page": 26,
    "ref": "Intext 7.12; Ex. 7.24–7.31",
    "kind": "Worked products",
    "title": "Ether products and synthesis examples",
    "points": [
      {
        "text": "Methyl propyl ether + HBr → CH3Br + propan-1-ol."
      },
      {
        "text": "Phenetole + HBr → phenol + ethyl bromide. tert-Butyl ethyl ether + HI → tert-butyl iodide + ethanol with limited HI."
      },
      {
        "text": "1-Propoxypropane + HI gives propyl iodide and propan-1-ol; benzyl ethyl ether preferentially gives benzyl iodide and ethanol with limited HI."
      },
      {
        "text": "Useful Williamson pairs are propoxide/1-halopropane, phenoxide/ethyl halide, tert-butoxide/MeI and ethoxide/MeI."
      }
    ],
    "compound": "ether"
  },
  {
    "chapter": 7,
    "page": 28,
    "ref": "§7.6.3; Ex. 7.31",
    "kind": "Ring reactions",
    "title": "Anisole electrophilic substitutions",
    "points": [
      {
        "text": "Br2 in ethanoic acid gives predominantly p-bromoanisole without a Lewis-acid catalyst."
      },
      {
        "text": "HNO3/H2SO4 gives o-/p-nitroanisole."
      },
      {
        "text": "R–X or RCOCl with anhydrous AlCl3 gives ortho/para alkylation or acylation."
      }
    ],
    "compound": "anisole"
  },
  {
    "chapter": 7,
    "page": 31,
    "ref": "Ex. 7.13, 7.20–7.21",
    "kind": "Worked routes",
    "title": "Alcohol preparations and reagent recall",
    "points": [
      {
        "text": "Styrene + dilute acid/water → 1-phenylethanol."
      },
      {
        "text": "Cyclohexylmethyl halide or 1-halopentane with aqueous OH⁻ gives its primary alcohol."
      },
      {
        "text": "Propene gives propan-2-ol by acid hydration."
      },
      {
        "text": "Benzyl chloride gives benzyl alcohol with aqueous KOH."
      },
      {
        "text": "Ethylmagnesium chloride + HCHO gives propan-1-ol; CH3MgBr + acetone gives tert-butanol, both after H3O⁺."
      },
      {
        "text": "Butan-2-one gives butan-2-ol with NaBH4."
      }
    ],
    "compound": "alc1"
  },
  {
    "chapter": 8,
    "page": 5,
    "ref": "§8.2.1–8.2.2; Example 8.1",
    "kind": "Reagent inventory",
    "title": "Carbonyl preparations from alcohols and unsaturation",
    "points": [
      {
        "text": "Primary/secondary alcohol oxidation gives aldehydes/ketones."
      },
      {
        "text": "Volatile alcohol vapours dehydrogenate over Ag or Cu; Chapter 7 gives Cu at 573 K."
      },
      {
        "text": "O3 then Zn/H2O cleaves alkenes (but-2-ene gives two ethanal)."
      },
      {
        "text": "HgSO4/H2SO4 hydration gives ethanal from ethyne and ketones from other alkynes."
      },
      {
        "text": "Allyl alcohol → propenal with PCC."
      }
    ],
    "compound": "ald"
  },
  {
    "chapter": 8,
    "page": 6,
    "ref": "§8.2.2–8.2.3",
    "kind": "Named reactions",
    "title": "Carbonyl preparations from acids, nitriles and arenes",
    "points": [
      {
        "text": "Rosenmund uses H2/Pd–BaSO4 (no methanal from this route); Stephen uses SnCl2/HCl then water; DIBAL-H gives aldehydes from nitriles or esters after hydrolysis."
      },
      {
        "text": "In the textbook, hex-4-enenitrile gives hex-4-enal without reducing the remote alkene."
      },
      {
        "text": "Etard is CrO2Cl2 then hydrolysis; CrO3/Ac2O forms a diacetate before hydrolysis."
      },
      {
        "text": "Benzal chloride hydrolyses to benzaldehyde."
      },
      {
        "text": "CO/HCl with AlCl3/CuCl gives Gattermann–Koch formylation."
      },
      {
        "text": "R2Cd from RMgX/CdCl2 converts acyl chlorides to ketones; RMgX adds to nitriles before hydrolysis."
      },
      {
        "text": "Friedel–Crafts acylates suitable arenes."
      }
    ],
    "compound": "cn"
  },
  {
    "chapter": 8,
    "page": 10,
    "ref": "§8.4.1; Ex. 8.18",
    "kind": "Selectivity",
    "title": "Carbonyl additions and reversibility",
    "points": [
      {
        "text": "Carbonyl attack gives a tetrahedral intermediate."
      },
      {
        "text": "Aldehydes generally react faster than comparable ketones; bulky or electron-donating groups reduce attack."
      },
      {
        "text": "HCN/CN⁻ makes cyanohydrins; cyclohexanone reacts more readily than the 2,2,6-trimethyl analogue."
      },
      {
        "text": "NaHSO3 forms reversible adducts best with aldehydes and accessible ketones; dilute acid or base releases the parent."
      }
    ],
    "compound": "ald"
  },
  {
    "chapter": 8,
    "page": 11,
    "ref": "§8.4.1; Table 8.2",
    "kind": "Reagent inventory",
    "title": "Protecting groups and nitrogen derivatives",
    "points": [
      {
        "text": "One alcohol adds to an aldehyde as a hemiacetal; more alcohol with dry HCl gives an acetal."
      },
      {
        "text": "Ethylene glycol with dry HCl gives a cyclic ketal; aqueous acid removes the protection."
      },
      {
        "text": "NH3 → imine (C=NH); primary amine → Schiff base; NH2OH → oxime; hydrazine → hydrazone; phenylhydrazine → phenylhydrazone; DNPH → 2,4-dinitrophenylhydrazone; semicarbazide → semicarbazone."
      },
      {
        "text": "Mild acid catalyses addition/elimination."
      },
      {
        "text": "The carbonyl-adjacent NH2 in semicarbazide is resonance-deactivated."
      }
    ],
    "compound": "ket"
  },
  {
    "chapter": 8,
    "page": 13,
    "ref": "§8.4.1(2)",
    "kind": "Named comparison",
    "title": "Clemmensen versus Wolff–Kishner",
    "points": [
      {
        "label": "Clemmensen",
        "text": "Zn(Hg) and concentrated HCl. Acidic medium."
      },
      {
        "label": "Wolff–Kishner",
        "text": "Hydrazine, then NaOH or KOH in hot ethylene glycol. Basic medium."
      },
      {
        "label": "Product",
        "text": "The carbonyl oxygen is removed. Ketones give an internal CH2 and aldehydes give a terminal CH3."
      },
      {
        "label": "Alcohol instead",
        "text": "NaBH4, LiAlH4 or catalytic hydrogenation reduce the carbonyl to an alcohol."
      }
    ],
    "compound": "ket"
  },
  {
    "chapter": 8,
    "page": 13,
    "ref": "§8.4.1(3); Ex. 8.13",
    "kind": "Tests",
    "title": "Tollens, Fehling and iodoform",
    "points": [
      {
        "label": "Tollens’ test",
        "text": "Warm with fresh ammoniacal AgNO3. Aldehydes give a silver mirror."
      },
      {
        "label": "Fehling’s test",
        "text": "Mix CuSO4 (A) with alkaline sodium potassium tartrate (B). Aliphatic aldehydes give red Cu2O. Aromatic aldehydes usually give no precipitate."
      },
      {
        "label": "Iodoform test",
        "text": "I2/NaOH gives yellow CHI3 with methyl ketones and compounds that oxidise to them. Ethanal and ethanol also give a positive result."
      },
      {
        "label": "Acid vs phenol or ester",
        "text": "NaHCO3 gives CO2 with an ordinary carboxylic acid."
      }
    ],
    "compound": "ald"
  },
  {
    "chapter": 8,
    "page": 14,
    "ref": "§8.4.1(3); Ex. 8.19",
    "kind": "Special cases",
    "title": "Haloform and oxidation products",
    "points": [
      {
        "text": "Hypohalites oxidise methyl ketones to carboxylate plus haloform; the written iodine test gives CHI3."
      },
      {
        "text": "The methyl carbon is lost from the acid product."
      },
      {
        "text": "Strong oxidation of ketones can split either adjacent C–C bond."
      },
      {
        "text": "In 8.19, pentan-2-one meets the iodoform, bisulphite and cleavage clues."
      }
    ],
    "compound": "ket"
  },
  {
    "chapter": 8,
    "page": 15,
    "ref": "§8.4.1(4)–(5); Ex. 8.7–8.9",
    "kind": "Reaction decisions",
    "title": "Aldol or Cannizzaro",
    "points": [
      {
        "label": "Aldol",
        "text": "An aldehyde or ketone with an α-H can self-aldol in dilute base. Heat dehydrates the β-hydroxy product."
      },
      {
        "label": "Cannizzaro",
        "text": "An aldehyde with no α-H can disproportionate in concentrated base."
      },
      {
        "label": "Ketones with no α-H",
        "text": "Benzophenone gives neither reaction."
      },
      {
        "label": "Crossed aldol",
        "text": "Two enolisable partners can give four constitutional condensation products, two self and two crossed."
      },
      {
        "label": "Benzaldehyde",
        "text": "It lacks α-H but can still act as the electrophile in a crossed aldol."
      }
    ],
    "compound": "ald"
  },
  {
    "chapter": 8,
    "page": 19,
    "ref": "§8.7; Example 8.5 and Intext 8.7",
    "kind": "Reagent inventory",
    "title": "Six routes to carboxylic acids",
    "points": [
      {
        "text": "Oxidise 1° alcohols or aldehydes; oxidise alkylbenzene side chains with benzylic H or suitably substituted alkenes; hydrolyse nitriles through amides; carboxylate Grignards with CO2 then acid; hydrolyse acyl chlorides/anhydrides; hydrolyse esters."
      },
      {
        "text": "Acid hydrolysis gives acid directly; aqueous base initially gives carboxylate."
      },
      {
        "text": "Mild hydrolysis stops at amide."
      },
      {
        "text": "Strong alkene cleavage of cyclohexene gives adipic acid."
      },
      {
        "text": "Use diazotisation plus cyanation for nitroaryl acid routes when a nitro group is incompatible with Grignard formation."
      }
    ],
    "compound": "acid"
  },
  {
    "chapter": 8,
    "page": 23,
    "ref": "§8.9; Ex. 8.18, 8.20",
    "kind": "Mechanisms",
    "title": "Carboxylic acid reactivity and equilibrium",
    "points": [
      {
        "text": "Na gives H2; carbonates/hydrogencarbonates give CO2."
      },
      {
        "text": "Electron withdrawal strengthens acids, with nearer α-halogens more effective."
      },
      {
        "text": "H2SO4 or P2O5 gives anhydrides; SOCl2, PCl5 or PCl3 gives acyl chlorides."
      },
      {
        "text": "Esterification involves protonation, addition, proton transfer and water loss; remove water or ester to shift equilibrium."
      },
      {
        "text": "NH3 gives an ammonium salt, which dehydrates on heating to an amide."
      }
    ],
    "compound": "acid"
  },
  {
    "chapter": 8,
    "page": 27,
    "ref": "§8.9.3–8.9.4",
    "kind": "Named and special cases",
    "title": "Reductions, carbon loss and α-halogenation",
    "points": [
      {
        "text": "LiAlH4 or diborane reduces RCOOH to RCH2OH."
      },
      {
        "text": "Soda lime (NaOH/CaO) removes one carbon from sodium carboxylate; Kolbe electrolysis couples R radicals after loss of CO2."
      },
      {
        "text": "Hell–Volhard–Zelinsky needs an α-H and Cl2 or Br2 with red P, then water."
      },
      {
        "text": "COOH directs ring substitution meta and deactivates the ring; Friedel–Crafts is unsuitable."
      }
    ],
    "compound": "acid"
  },
  {
    "chapter": 8,
    "page": 30,
    "ref": "Ex. 8.8–8.9",
    "kind": "Worked routes",
    "title": "Ethanal and mixed aldol cases",
    "points": [
      {
        "text": "Ethanal with cold dilute NaOH → 3-hydroxybutanal."
      },
      {
        "text": "NaBH4 gives butane-1,3-diol."
      },
      {
        "text": "Heating the aldol gives but-2-enal; mild aldehyde oxidation then acidification gives but-2-enoic acid."
      },
      {
        "text": "For propanal/butanal, label which partner supplies the α-carbon and which supplies the OH-bearing carbon; dehydration gives the two self and two crossed products."
      }
    ],
    "compound": "acetaldehyde"
  },
  {
    "chapter": 8,
    "page": 30,
    "ref": "Ex. 8.14",
    "kind": "Worked routes",
    "title": "Substituted benzoic acids and benzaldehyde",
    "points": [
      {
        "text": "From benzene, make toluene by CH3Cl/AlCl3."
      },
      {
        "text": "Side-chain oxidation gives benzoic acid; add MeOH/H⁺ for methyl benzoate or mixed-acid nitration for meta nitro."
      },
      {
        "text": "For para nitro acid/aldehyde, nitrate toluene, isolate the para isomer, then perform strong oxidation or Etard oxidation, respectively."
      },
      {
        "text": "Toluene → benzyl chloride (Cl2/light) → phenylacetonitrile (KCN) → phenylacetic acid (hydrolysis)."
      }
    ],
    "compound": "benzene"
  },
  {
    "chapter": 8,
    "page": 30,
    "ref": "Ex. 8.15",
    "kind": "Worked routes",
    "title": "Two-step textbook conversions",
    "points": [
      {
        "label": "Propene",
        "text": "Propanone → propan-2-ol → propene.",
        "steps": [
          247,
          249
        ]
      },
      {
        "label": "Benzaldehyde",
        "text": "Benzoic acid → benzoyl chloride → benzaldehyde (Rosenmund reduction).",
        "steps": [
          235,
          236
        ]
      },
      {
        "label": "3-Hydroxybutanal",
        "text": "Ethanol → ethanal → 3-hydroxybutanal.",
        "steps": [
          78,
          254
        ]
      },
      {
        "label": "m-Nitroacetophenone",
        "text": "Benzene → acetophenone → m-nitroacetophenone.",
        "steps": [
          96,
          157
        ]
      },
      {
        "label": "Benzophenone",
        "text": "Benzaldehyde + PhMgBr → diphenylmethanol → benzophenone.",
        "steps": [
          242,
          243
        ]
      },
      {
        "label": "1-Phenylethanol",
        "text": "Bromobenzene → PhMgBr → 1-phenylethanol with ethanal.",
        "steps": [
          244,
          245
        ]
      },
      {
        "label": "3-Phenylpropan-1-ol",
        "text": "Benzaldehyde → cinnamaldehyde (ethanal/base) → 3-phenylpropan-1-ol (hydrogenation).",
        "steps": [
          309,
          310
        ]
      },
      {
        "label": "Mandelic acid",
        "text": "Benzaldehyde → cyanohydrin → mandelic acid.",
        "steps": [
          311,
          312
        ]
      },
      {
        "label": "m-Nitrobenzyl alcohol",
        "text": "Benzoic acid → m-nitrobenzoic acid → m-nitrobenzyl alcohol (selective BH3 reduction).",
        "steps": [
          156,
          313
        ]
      }
    ],
    "compound": ""
  },
  {
    "chapter": 9,
    "page": 4,
    "ref": "§9.4; Examples 9.1–9.2",
    "kind": "Reagent inventory",
    "title": "Five ways to prepare amines",
    "points": [
      {
        "text": "Reduce nitro with H2/Ni, Pd or Pt, or Fe/HCl or Sn/HCl; liberate free amine with base when needed."
      },
      {
        "text": "Haloalkane ammonolysis uses excess NH3 to favour a primary amine and can proceed to further alkylation."
      },
      {
        "text": "Reduce nitriles or amides with LiAlH4 (nitriles also H2/catalyst); nitrile C stays as CH2."
      },
      {
        "text": "Gabriel is suitable for primary alkylamines."
      },
      {
        "text": "Hofmann removes one carbon from an amide with Br2/NaOH."
      }
    ],
    "compound": "amine1"
  },
  {
    "chapter": 9,
    "page": 8,
    "ref": "§9.6(1)–(2); Ex. 9.3",
    "kind": "Special cases",
    "title": "Basicity and acylation",
    "points": [
      {
        "text": "Amines form ammonium salts and regenerate on adding base."
      },
      {
        "text": "Basicity order depends on gas/solution and alkyl group because solvation matters."
      },
      {
        "text": "Aniline is less basic than alkylamines because its lone pair is delocalised."
      },
      {
        "text": "Primary and secondary amines acylate; tertiary amines lack N–H."
      },
      {
        "text": "Methylamine in water supplies OH⁻, which precipitates hydrated ferric oxide/Fe(OH)3 from FeCl3."
      }
    ],
    "compound": "amine1"
  },
  {
    "chapter": 9,
    "page": 13,
    "ref": "§9.6(4)–(6); Ex. 9.2, 9.6",
    "kind": "Tests",
    "title": "Carbylamine, HNO2 and Hinsberg",
    "points": [
      {
        "label": "Carbylamine",
        "text": "Heat with CHCl3 and alcoholic KOH. Only primary amines, aliphatic or aromatic, give a positive result."
      },
      {
        "label": "Nitrous acid",
        "text": "Primary aliphatic amines release N2 and typically give alcohol products. Primary aromatic amines form diazonium salts at 273–278 K. NCERT works these two primary cases and notes that secondary and tertiary amines behave differently."
      },
      {
        "label": "Hinsberg",
        "text": "Primary gives a sulphonamide soluble in alkali. Secondary gives an insoluble sulphonamide. Tertiary gives no sulphonamide and dissolves in dilute acid as a salt."
      }
    ],
    "compound": "amine1"
  },
  {
    "chapter": 9,
    "page": 14,
    "ref": "§9.6(7)",
    "kind": "Selectivity",
    "title": "Direct aniline substitution versus protection",
    "points": [
      {
        "text": "Bromine water gives white 2,4,6-tribromoaniline."
      },
      {
        "text": "Protect as acetanilide before bromination or nitration to favour para mono-substitution, then hydrolyse."
      },
      {
        "text": "Direct nitration gives significant meta product because strongly acidic medium forms anilinium."
      },
      {
        "text": "Conc. H2SO4 followed by heat gives sulphanilic acid."
      },
      {
        "text": "Aniline forms a salt with AlCl3 and does not undergo normal Friedel–Crafts."
      }
    ],
    "compound": "aniline"
  },
  {
    "chapter": 9,
    "page": 16,
    "ref": "§§9.7–9.9; Ex. 9.11, 9.13",
    "kind": "Reagents",
    "title": "Full diazonium substitution and retention set",
    "points": [
      {
        "text": "NaNO2/HCl, 273–278 K, forms aryl diazonium ion."
      },
      {
        "text": "CuCl/HCl or CuBr/HBr or CuCN gives Sandmeyer substitution; Gattermann uses Cu powder with HCl/HBr."
      },
      {
        "text": "KI gives iodide; HBF4 then heat gives fluoride; HBF4 followed by NaNO2/Cu and heat gives nitrobenzene."
      },
      {
        "text": "Warm water gives phenol; H3PO2/H2O or ethanol gives arene."
      },
      {
        "text": "Phenol couples in mildly basic medium and aniline in weakly acidic medium, mainly para and with N=N retained."
      }
    ],
    "compound": "diazo"
  },
  {
    "chapter": 9,
    "page": 19,
    "ref": "Example 9.5",
    "kind": "Worked route",
    "title": "4-Nitrotoluene to 2-bromobenzoic acid",
    "points": [
      {
        "text": "Brominate 4-nitrotoluene at C2 (ortho to methyl, meta to NO2)."
      },
      {
        "text": "Reduce nitro to amino, diazotise, replace the diazonium group by H with H3PO2, then oxidise 2-bromotoluene with KMnO4 and acidify."
      }
    ],
    "compound": "aniline"
  },
  {
    "chapter": 9,
    "page": 21,
    "ref": "Ex. 9.5",
    "kind": "Worked routes",
    "title": "Ascending and descending one-carbon series",
    "points": [
      {
        "text": "Acid → amide (NH3/heat) → one-carbon-shorter amine (Hofmann)."
      },
      {
        "text": "Hexanenitrile → hexanamide by controlled hydrolysis → pentan-1-amine."
      },
      {
        "text": "Methanol → methyl halide → ethanenitrile → ethanoic acid."
      },
      {
        "text": "Ethanoic acid → ethanol → ethyl halide → propanenitrile → propanoic acid."
      },
      {
        "text": "Ethanamine → ethanol → ethanoic acid → acetamide → methanamine."
      },
      {
        "text": "Methanamine → methanol → methyl halide → ethanenitrile → ethanamine."
      },
      {
        "text": "Nitromethane → methanamine then controlled methylation or methylformamide reduction."
      },
      {
        "text": "Propanoic acid → propanamide → ethanamine → ethanol → ethanoic acid."
      }
    ],
    "compound": "amine1"
  },
  {
    "chapter": 9,
    "page": 21,
    "ref": "Ex. 9.8–9.11",
    "kind": "Worked routes",
    "title": "Aromatic conversions and reaction sequences",
    "points": [
      {
        "text": "Nitrobenzene → aniline → diazonium → benzonitrile → benzoic acid."
      },
      {
        "text": "For m-bromophenol: nitrate benzene, brominate nitrobenzene, reduce, diazotise, then warm with water."
      },
      {
        "text": "Benzoic acid → benzamide → aniline by Hofmann."
      },
      {
        "text": "Brominate aniline before diazotisation and HBF4/heat for tribromofluorobenzene."
      },
      {
        "text": "Benzyl chloride → benzyl cyanide → 2-phenylethylamine."
      },
      {
        "text": "Chlorobenzene → p-nitrochlorobenzene → p-chloroaniline."
      },
      {
        "text": "Aniline → acetanilide → p-bromoacetanilide → p-bromoaniline."
      },
      {
        "text": "Benzamide → benzoic acid → benzoyl chloride → benzaldehyde → toluene."
      },
      {
        "text": "Aniline → benzonitrile through diazotisation and cyanation → benzaldehyde → benzyl alcohol."
      }
    ],
    "compound": "aniline"
  },
  {
    "chapter": 9,
    "page": 21,
    "ref": "Ex. 9.9",
    "kind": "Worked products",
    "title": "Identify A, B and C",
    "points": [
      {
        "text": "i: propanenitrile, propanamide, ethanamine. ii: benzonitrile, benzoic acid, benzamide. iii: propanenitrile, propan-1-amine, propan-1-ol as the textbook target; aliphatic diazotisation can give side products. iv: aniline, benzenediazonium chloride, phenol. v: acetamide, methanamine, methanol. vi: aniline, benzenediazonium salt, benzene."
      }
    ],
    "compound": "cn"
  },
  {
    "chapter": 10,
    "page": 3,
    "ref": "§10.1.2; Ex. 10.9–10.10",
    "kind": "Reagent inventory",
    "title": "D-glucose structural evidence and its exceptions",
    "points": [
      {
        "text": "HI and prolonged heating → n-hexane."
      },
      {
        "text": "NH2OH → oxime; HCN → cyanohydrin; Br2 water → gluconic acid; acetic anhydride → pentaacetate; HNO3 → saccharic acid."
      },
      {
        "text": "Glucose can give these open-chain derivatives yet fails Schiff’s test and NaHSO3 addition."
      },
      {
        "text": "Its pentaacetate does not react with NH2OH, supporting a cyclic form. α/β pyranoses differ at C1 and equilibrate through the open chain."
      }
    ],
    "compound": "glucose"
  },
  {
    "chapter": 10,
    "page": 7,
    "ref": "§10.1.3–10.1.4; Ex. 10.5–10.8",
    "kind": "Special cases",
    "title": "Reducing sugars, linkages and hydrolysis",
    "points": [
      {
        "text": "Sucrose links glucose C1 to fructose C2, so both anomeric centres are blocked."
      },
      {
        "text": "Hydrolysis yields one of each, and the rotation changes sign (invert sugar)."
      },
      {
        "text": "Maltose α(1→4) yields two glucoses; lactose β(1→4) yields galactose plus glucose."
      },
      {
        "text": "Both are reducing."
      },
      {
        "text": "The chapter states that aldoses and ketoses can be reducing sugars."
      },
      {
        "text": "Starch hydrolyses to glucose, and cellulose is a β-glucose polymer."
      }
    ],
    "compound": "sucrose"
  },
  {
    "chapter": 10,
    "page": 12,
    "ref": "§10.2; Ex. 10.12, 10.18",
    "kind": "Special cases",
    "title": "Zwitterions, peptide hydrolysis and denaturation",
    "points": [
      {
        "text": "Amino acids can transfer an internal proton to form zwitterions."
      },
      {
        "text": "Condensation forms peptide bonds; hydrolysis cleaves them."
      },
      {
        "text": "Denaturation disrupts higher structure while the primary sequence stays intact."
      },
      {
        "text": "Heating egg white is the textbook example; acidification during curdling is another."
      }
    ],
    "compound": "peptide"
  },
  {
    "chapter": 10,
    "page": 15,
    "ref": "§10.3",
    "kind": "Enzyme reaction",
    "title": "Maltase example",
    "points": [
      {
        "text": "Maltase catalyses hydrolysis of one maltose molecule to two glucose molecules."
      },
      {
        "text": "Enzymes are substrate-selective; sucrase catalyses sucrose hydrolysis."
      }
    ],
    "compound": "maltose"
  },
  {
    "chapter": 10,
    "page": 17,
    "ref": "§10.5; Intext 10.7–10.8",
    "kind": "Hydrolysis and bonding",
    "title": "Nucleosides, nucleotides, DNA and RNA",
    "points": [
      {
        "text": "Base plus pentose gives a nucleoside."
      },
      {
        "text": "A phosphate ester makes a nucleotide."
      },
      {
        "text": "Nucleotides link through 3′–5′ phosphodiester bonds."
      },
      {
        "text": "Complete hydrolysis gives pentose, phosphoric acid and bases; DNA yields 2-deoxyribose and A/G/C/T, RNA yields ribose and A/G/C/U."
      }
    ],
    "compound": "dna"
  },
  {
    "chapter": 6,
    "page": 28,
    "ref": "Intext 6.9",
    "kind": "Worked reaction sequences",
    "title": "Grignard quenching with water and heavy water",
    "points": [
      {
        "text": "Bromocyclohexane with Mg/dry ether gives cyclohexylmagnesium bromide, which H2O converts to cyclohexane."
      },
      {
        "text": "D2O converts isopropylmagnesium bromide to propane-2-d."
      },
      {
        "text": "Water converts tert-butylmagnesium halide to isobutane; coupling of the same tert-butyl halide formally gives the dimer drawn in the exercise, although elimination competes for tertiary substrates."
      }
    ],
    "compound": "mg"
  },
  {
    "chapter": 7,
    "page": 33,
    "ref": "Intext 7.4–7.7, 7.10–7.11",
    "kind": "Worked cases",
    "title": "Alcohol and Williamson examples from the answers",
    "points": [
      {
        "text": "Isopropylmagnesium bromide + HCHO gives 2-methylpropan-1-ol, and cyclohexylmagnesium bromide + HCHO gives cyclohexylmethanol."
      },
      {
        "text": "Reduce the ketone end of the shown keto ester with NaBH4 while keeping the ester."
      },
      {
        "text": "Dehydrate 2-methylcyclohexanol to mainly 1-methylcyclohexene; the textbook gives an alkene mixture for butan-1-ol."
      },
      {
        "text": "Make 2-ethoxy-3-methylpentane with the 3-methylpentan-2-olate and ethyl bromide."
      },
      {
        "text": "For p-nitroanisole use p-nitrophenoxide plus a methyl halide in the Williamson assignment."
      }
    ],
    "compound": "mg"
  },
  {
    "chapter": 8,
    "page": 8,
    "ref": "Example 8.1 and Intext 8.2",
    "kind": "Worked products",
    "title": "Carbonyl examples with specific conditions",
    "points": [
      {
        "text": "Hexan-1-ol and allyl alcohol oxidise with PCC to hexanal and propenal."
      },
      {
        "text": "Cyclohexanol oxidises with anhydrous CrO3. p-Fluorotoluene gives p-fluorobenzaldehyde by Etard or CrO3/Ac2O then hydrolysis."
      },
      {
        "text": "Ethanenitrile gives ethanal with DIBAL-H."
      },
      {
        "text": "But-2-ene gives two ethanal by reductive ozonolysis."
      },
      {
        "text": "In Intext 8.2 benzene plus propionyl chloride gives propiophenone, dibenzylcadmium transfers benzyl to acetyl chloride, propyne gives acetone, and Etard oxidation gives p-nitrobenzaldehyde from the illustrated substrate."
      }
    ],
    "compound": "ald"
  },
  {
    "chapter": 8,
    "page": 22,
    "ref": "Example 8.5(iii)",
    "kind": "Textbook caveat",
    "title": "The printed nitroaryl Grignard scheme",
    "points": [
      {
        "text": "NCERT draws a Grignard route for 3-nitrobromobenzene → 3-nitrobenzoic acid."
      },
      {
        "text": "Nitro groups generally do not tolerate normal Grignard formation."
      },
      {
        "text": "Treat that figure as the printed illustration, and do not apply the aryl halide → Grignard rule indiscriminately to nitroaryl substrates."
      },
      {
        "text": "The atlas avoids using that printed scheme as a recommended automatic route."
      }
    ],
    "compound": "mg"
  },
  {
    "chapter": 8,
    "page": 22,
    "ref": "Example 8.5; Intext 8.7",
    "kind": "Worked products",
    "title": "Benzoic acid and dicarboxylic acid examples",
    "points": [
      {
        "text": "Oxidise ethylbenzene and styrene with hot KMnO4, then acidify; acetophenone also gives benzoic acid by strong oxidative cleavage or by iodoform then acidification."
      },
      {
        "text": "Bromobenzene gives benzoic acid via PhMgBr, CO2 and acid."
      },
      {
        "text": "Jones oxidation gives butanoic acid from butan-1-ol."
      },
      {
        "text": "4-Methylacetophenone gives terephthalic acid on strong oxidation; cyclohexene gives adipic acid."
      },
      {
        "text": "Tollens oxidation of butanal gives butanoate, followed by acidification if free acid is wanted."
      }
    ],
    "compound": "benzo"
  },
  {
    "chapter": 8,
    "page": 29,
    "ref": "Ex. 8.5–8.6",
    "kind": "Worked products",
    "title": "Carbonyl derivatives and selectivity on bifunctional molecules",
    "points": [
      {
        "text": "Ex. 8.5 applies DNPH, NH2OH, methanol/dry acid, semicarbazide, ethylene glycol/dry acid and one methanol addition to the respective specified carbonyls."
      },
      {
        "text": "In Ex. 8.6, PhMgBr then workup gives the benzylic-type secondary alcohol; Tollens gives cyclohexanecarboxylate; semicarbazide gives the semicarbazone; EtOH/acid gives the diethyl acetal; Zn(Hg)/HCl removes the aldehyde oxygen to give methylcyclohexane."
      }
    ],
    "compound": "ald"
  },
  {
    "chapter": 8,
    "page": 31,
    "ref": "Ex. 8.17",
    "kind": "Worked products",
    "title": "Read the synthesis figures by functional group",
    "points": [
      {
        "text": "Ethylbenzene → benzoic acid on strong oxidation."
      },
      {
        "text": "Phthalic acid is activated by SOCl2."
      },
      {
        "text": "Benzaldehyde gives its semicarbazone."
      },
      {
        "text": "Benzene plus benzoyl chloride/AlCl3 gives benzophenone."
      },
      {
        "text": "Tollens oxidises the aldehyde in the ketone–aldehyde substrate while retaining the ketone."
      },
      {
        "text": "Cyanide at the aldehyde in the ortho-formyl acid forms its cyanohydrin in the textbook exercise."
      },
      {
        "text": "Benzaldehyde plus propanal gives Ph–CH=C(CH3)–CHO."
      },
      {
        "text": "NaBH4 reduces the ketone in ethyl acetoacetate while retaining the ester."
      },
      {
        "text": "CrO3 gives cyclohexanone from cyclohexanol."
      },
      {
        "text": "Methylenecyclohexane → cyclohexylmethanol (hydroboration) → cyclohexanecarbaldehyde (PCC)."
      },
      {
        "text": "Reductive ozonolysis of cyclohexylidenecyclohexane gives two cyclohexanones."
      }
    ],
    "compound": "ald"
  },
  {
    "chapter": 9,
    "page": 12,
    "ref": "§9.6(2); Examples 9.3–9.4",
    "kind": "Reagents",
    "title": "Acylation details and the benzamide example",
    "points": [
      {
        "text": "Primary and secondary amines undergo acylation with acid chlorides or anhydrides, and benzoylation with benzoyl chloride."
      },
      {
        "text": "Pyridine captures HCl."
      },
      {
        "text": "Aniline with acetic anhydride gives acetanilide."
      },
      {
        "text": "Methylamine with benzoyl chloride gives N-methylbenzamide."
      },
      {
        "text": "With a carboxylic acid at room temperature, expect the ammonium carboxylate salt first."
      }
    ],
    "compound": "amine1"
  },
  {
    "chapter": 10,
    "page": 5,
    "ref": "§10.1.2",
    "kind": "Conditions",
    "title": "Glucose anomers and crystallisation",
    "points": [
      {
        "text": "The 2025–26 text distinguishes α-glucose from concentrated glucose solution at 303 K and β-glucose from hot saturated aqueous solution at 371 K."
      },
      {
        "text": "The forms differ only at C1."
      },
      {
        "text": "Fructose forms a furanose by addition of C5–OH to C2, making C2 anomeric."
      }
    ],
    "compound": "glucose"
  }
];

export const routeExamples = {
  "ket/croton": [
    351,
    352
  ],
  "ald/croton": [
    254,
    255
  ],
  "acetone/oxime": [
    353
  ],
  "acetone/cyanohydrin": [
    354
  ]
};
