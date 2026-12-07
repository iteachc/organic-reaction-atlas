export const reactions = [
  {
    "id": 0,
    "chapter": 6,
    "from": "alkane",
    "to": "halo",
    "name": "Free-radical halogenation",
    "reagent": "Cl2 or Br2, UV light",
    "note": "Use an alkane with a terminal methyl group, for example ethane. Isolate the primary monohalide before continuing. Halogenation can give positional isomers and multiple substitutions.",
    "exclude": false,
    "produces": "primary",
    "onlyFirst": true
  },
  {
    "id": 1,
    "chapter": 6,
    "from": "alkene",
    "to": "halo",
    "name": "Hydrohalogenation",
    "reagent": "HCl, HBr or HI",
    "note": "Markovnikov addition for an unsymmetrical alkene under ordinary ionic conditions.",
    "exclude": false,
    "requires": "terminal",
    "produces": "unknown",
    "scheme": [
      "R–CH=CH2",
      "R–CH(X)–CH3"
    ]
  },
  {
    "id": 2,
    "chapter": 6,
    "from": "alkene",
    "to": "halo",
    "name": "Kharasch peroxide effect",
    "reagent": "HBr, organic peroxide",
    "note": "Anti-Markovnikov orientation. The peroxide effect applies to HBr.",
    "exclude": false,
    "requires": "terminal",
    "produces": "primary",
    "scheme": [
      "R–CH=CH2",
      "R–CH2–CH2–Br"
    ]
  },
  {
    "id": 3,
    "chapter": 6,
    "from": "alkene",
    "to": "di",
    "name": "Halogen addition",
    "reagent": "Br2 in CCl4",
    "note": "The bromine colour disappears. Br atoms add across the double bond.",
    "exclude": false
  },
  {
    "id": 4,
    "chapter": 6,
    "from": "alc1",
    "to": "halo",
    "name": "Alcohol substitution",
    "reagent": "SOCl2",
    "note": "Forms an alkyl chloride. SO2 and HCl leave as gases.",
    "exclude": false,
    "produces": "primary",
    "scheme": [
      "",
      "R–CH2–X"
    ]
  },
  {
    "id": 5,
    "chapter": 6,
    "from": "alc1",
    "to": "halo",
    "name": "Alcohol substitution",
    "reagent": "PCl3, PCl5 or PBr3",
    "note": "The phosphorus reagent determines whether the product is a chloride or bromide.",
    "exclude": false,
    "produces": "primary",
    "scheme": [
      "",
      "R–CH2–X"
    ]
  },
  {
    "id": 6,
    "chapter": 6,
    "from": "alc1",
    "to": "halo",
    "name": "Lucas reaction · primary alcohol",
    "reagent": "Conc. HCl / ZnCl2; warming may be needed",
    "note": "Primary alcohols generally show no immediate turbidity with Lucas reagent at room temperature. Under suitable conditions the product is an alkyl chloride.",
    "exclude": false,
    "produces": "primary",
    "scheme": [
      "",
      "R–CH2–X"
    ]
  },
  {
    "id": 7,
    "chapter": 6,
    "from": "alc2",
    "to": "halo",
    "name": "Lucas reaction · secondary alcohol",
    "reagent": "Conc. HCl / ZnCl2",
    "note": "Secondary alcohols give turbidity after a few minutes in the Lucas test.",
    "exclude": false,
    "produces": "secondary",
    "scheme": [
      "",
      "R–CH(X)–R′"
    ]
  },
  {
    "id": 8,
    "chapter": 6,
    "from": "alc3",
    "to": "halo",
    "name": "Lucas reaction · tertiary alcohol",
    "reagent": "Conc. HCl / ZnCl2",
    "note": "Tertiary alcohols give immediate turbidity in the Lucas test.",
    "exclude": false,
    "produces": "tertiary",
    "scheme": [
      "",
      "R–C(X)(R′)–R″"
    ]
  },
  {
    "id": 9,
    "chapter": 6,
    "from": "halo",
    "to": "iodo",
    "name": "Finkelstein reaction",
    "reagent": "NaI, dry acetone",
    "note": "Converts an alkyl chloride or bromide to an iodide. NaCl or NaBr precipitates.",
    "exclude": true,
    "page": 7
  },
  {
    "id": 10,
    "chapter": 6,
    "from": "halo",
    "to": "fluoro",
    "name": "Swarts reaction",
    "reagent": "AgF, SbF3 or another metallic fluoride",
    "note": "Converts alkyl chloride or bromide to alkyl fluoride.",
    "exclude": true,
    "page": 8
  },
  {
    "id": 11,
    "chapter": 6,
    "from": "halo",
    "to": "alc1",
    "name": "Hydrolysis",
    "reagent": "Aqueous KOH",
    "note": "This arrow applies to primary haloalkanes. Substitution replaces X with OH.",
    "exclude": false,
    "requires": "primary",
    "scheme": [
      "R–CH2–X",
      ""
    ]
  },
  {
    "id": 12,
    "chapter": 6,
    "from": "halo",
    "to": "alc2",
    "name": "Hydrolysis",
    "reagent": "Aqueous KOH",
    "note": "Use a secondary haloalkane to make a secondary alcohol.",
    "exclude": false,
    "requires": "secondary",
    "scheme": [
      "R–CH(X)–R′",
      ""
    ]
  },
  {
    "id": 13,
    "chapter": 6,
    "from": "halo",
    "to": "alc3",
    "name": "Hydrolysis",
    "reagent": "Aqueous KOH",
    "note": "Use a tertiary haloalkane to make a tertiary alcohol. Elimination can compete.",
    "exclude": true,
    "requires": "tertiary",
    "scheme": [
      "R–C(X)(R′)–R″",
      ""
    ]
  },
  {
    "id": 14,
    "chapter": 6,
    "from": "halo",
    "to": "alkene",
    "name": "β-Elimination",
    "reagent": "Alcoholic KOH, heat",
    "note": "A primary haloalkane with a β-hydrogen gives a terminal alkene. With other haloalkanes that can give several alkenes, the more substituted one often predominates (Saytzeff rule).",
    "exclude": false,
    "requires": "primary",
    "produces": "terminal",
    "scheme": [
      "R–CH2–CH2–X",
      "R–CH=CH2"
    ]
  },
  {
    "id": 15,
    "chapter": 6,
    "from": "halo",
    "to": "cn",
    "name": "Cyanide substitution",
    "reagent": "Alcoholic KCN",
    "note": "Use a methyl or primary haloalkane in this route. The C end of CN⁻ bonds to R and adds one carbon to the chain.",
    "exclude": false,
    "requires": "primary",
    "carbonChange": 1,
    "page": 12
  },
  {
    "id": 16,
    "chapter": 6,
    "from": "halo",
    "to": "nc",
    "name": "Isocyanide formation",
    "reagent": "AgCN",
    "note": "AgCN favours N-attack. The product is R–N≡C.",
    "exclude": false,
    "requires": "primary",
    "page": 12
  },
  {
    "id": 17,
    "chapter": 6,
    "from": "halo",
    "to": "no2",
    "name": "Nitroalkane formation",
    "reagent": "AgNO2",
    "note": "N-attack gives R–NO2.",
    "exclude": false,
    "requires": "primary"
  },
  {
    "id": 18,
    "chapter": 6,
    "from": "halo",
    "to": "ono",
    "name": "Alkyl nitrite formation",
    "reagent": "KNO2",
    "note": "O-attack gives R–O–N=O. Compare with AgNO2.",
    "exclude": false,
    "requires": "primary"
  },
  {
    "id": 19,
    "chapter": 6,
    "from": "halo",
    "to": "amine1",
    "name": "Ammonolysis",
    "reagent": "Excess alcoholic NH3, heat; then base",
    "note": "The reaction can also make higher amines and quaternary salts. Excess NH3 favours the primary amine.",
    "exclude": false,
    "requires": "primary"
  },
  {
    "id": 20,
    "chapter": 6,
    "from": "halo",
    "to": "ester",
    "name": "Carboxylate substitution",
    "reagent": "R′COOAg",
    "note": "A carboxylate nucleophile gives an ester, R′COOR.",
    "exclude": true,
    "scheme": [
      "",
      "R′–C(=O)–O–R"
    ]
  },
  {
    "id": 21,
    "chapter": 6,
    "from": "halo",
    "to": "ether",
    "name": "Williamson ether synthesis",
    "reagent": "Sodium alkoxide, R′ONa",
    "note": "Choose a methyl or primary halide for SN2. Tertiary halides favour elimination.",
    "exclude": false,
    "requires": "primary",
    "carbonChange": "var",
    "scheme": [
      "",
      "R–O–R′"
    ]
  },
  {
    "id": 22,
    "chapter": 6,
    "from": "halo",
    "to": "mg",
    "name": "Grignard formation",
    "reagent": "Mg, dry ether",
    "note": "Keep moisture away. Water protonates the Grignard reagent.",
    "exclude": false
  },
  {
    "id": 23,
    "chapter": 6,
    "from": "halo",
    "to": "coupled",
    "name": "Wurtz reaction",
    "reagent": "2 Na, dry ether",
    "note": "Use two equivalents of the same alkyl halide for a symmetrical alkane.",
    "exclude": true,
    "scheme": [
      "2 R–X",
      ""
    ]
  },
  {
    "id": 24,
    "chapter": 6,
    "from": "mg",
    "to": "alkane",
    "name": "Protonation of Grignard reagent",
    "reagent": "H2O or another proton donor",
    "note": "R takes up H. This is why Grignard reagents require dry conditions.",
    "exclude": false
  },
  {
    "id": 25,
    "chapter": 6,
    "from": "benzene",
    "to": "chlorobenzene",
    "name": "Electrophilic chlorination",
    "reagent": "Cl2 / anhydrous FeCl3",
    "note": "Substitution takes place on the aromatic ring.",
    "exclude": false
  },
  {
    "id": 26,
    "chapter": 6,
    "from": "benzene",
    "to": "bromobenzene",
    "name": "Electrophilic bromination",
    "reagent": "Br2 / iron or FeBr3",
    "note": "Substitution takes place on the aromatic ring.",
    "exclude": false
  },
  {
    "id": 27,
    "chapter": 6,
    "from": "benzene",
    "to": "iodobenzene",
    "name": "Electrophilic iodination",
    "reagent": "I2 with HNO3 or HIO4",
    "note": "An oxidant removes HI and favours substitution.",
    "exclude": false
  },
  {
    "id": 28,
    "chapter": 6,
    "from": "aryl",
    "to": "biphenyl",
    "name": "Fittig reaction",
    "reagent": "2 Na, dry ether",
    "note": "The biphenyl example uses two equivalents of a phenyl halide.",
    "exclude": true,
    "scheme": [
      "2 Ph–X",
      ""
    ]
  },
  {
    "id": 29,
    "chapter": 6,
    "from": "aryl",
    "to": "toluene",
    "name": "Wurtz–Fittig reaction",
    "reagent": "CH3X, Na, dry ether",
    "note": "Phenyl halide and methyl halide give toluene. Other alkyl halides give other alkyl arenes.",
    "exclude": true,
    "scheme": [
      "Ph–X + CH3–X",
      ""
    ]
  },
  {
    "id": 30,
    "chapter": 6,
    "from": "chlorobenzene",
    "to": "subaryl",
    "name": "Ring substitution",
    "reagent": "Cl2 / FeCl3; or HNO3 / H2SO4; or fuming H2SO4",
    "note": "Representative halogenation, nitration and sulphonation. Halogen directs ortho/para and deactivates the ring.",
    "exclude": true
  },
  {
    "id": 31,
    "chapter": 6,
    "from": "chlorobenzene",
    "to": "nitroaryl",
    "name": "Nitration",
    "reagent": "Conc. HNO3 + conc. H2SO4",
    "note": "Gives ortho and para nitrochlorobenzene, typically with para predominant.",
    "exclude": false
  },
  {
    "id": 32,
    "chapter": 6,
    "from": "chlorobenzene",
    "to": "phenol",
    "name": "Dow conversion",
    "reagent": "1. NaOH, 623 K, 300 atm  2. H⁺",
    "note": "Sodium phenoxide forms first.",
    "exclude": false,
    "page": 24
  },
  {
    "id": 33,
    "chapter": 6,
    "from": "nitroaryl",
    "to": "nitrophenol",
    "name": "Activated aromatic substitution",
    "reagent": "Aqueous NaOH, heat; then H⁺",
    "note": "An ortho or para NO2 group activates displacement of X.",
    "exclude": true,
    "page": 24
  },
  {
    "id": 34,
    "chapter": 6,
    "from": "toluene",
    "to": "benzylchloride",
    "name": "Side-chain chlorination",
    "reagent": "Cl2, sunlight",
    "note": "Controlled monochlorination at the benzylic position.",
    "exclude": false
  },
  {
    "id": 35,
    "chapter": 7,
    "from": "alkene",
    "to": "alc2",
    "name": "Acid-catalysed hydration",
    "reagent": "H2O, dilute H2SO4",
    "note": "Propene gives propan-2-ol by Markovnikov addition. Alcohol class depends on the alkene.",
    "exclude": true,
    "requires": "terminal",
    "scheme": [
      "CH3–CH=CH2",
      "CH3–CH(OH)–CH3"
    ]
  },
  {
    "id": 36,
    "chapter": 7,
    "from": "alkene",
    "to": "alc1",
    "name": "Hydroboration–oxidation",
    "reagent": "1. BH3·THF  2. H2O2 / OH⁻",
    "note": "A terminal alkene gives a primary alcohol via anti-Markovnikov hydration.",
    "exclude": false,
    "requires": "terminal",
    "scheme": [
      "R–CH=CH2",
      "R–CH2–CH2–OH"
    ]
  },
  {
    "id": 37,
    "chapter": 7,
    "from": "alc1",
    "to": "alkene",
    "name": "Acid-catalysed dehydration",
    "reagent": "Conc. H2SO4, heat",
    "note": "Requires a β-hydrogen. On heating, elimination can compete with ether formation.",
    "exclude": false,
    "produces": "terminal",
    "scheme": [
      "R–CH2–CH2–OH",
      "R–CH=CH2"
    ]
  },
  {
    "id": 38,
    "chapter": 7,
    "from": "alc2",
    "to": "alkene",
    "name": "Acid-catalysed dehydration",
    "reagent": "85% H3PO4, 440 K",
    "note": "These are the NCERT conditions for propan-2-ol → propene. Secondary alcohols generally dehydrate more readily than primary alcohols.",
    "exclude": false,
    "produces": "unknown",
    "scheme": [
      "R–CH2–CH(OH)–R′",
      "R–CH=CH–R′"
    ]
  },
  {
    "id": 39,
    "chapter": 7,
    "from": "alc3",
    "to": "alkene",
    "name": "Acid-catalysed dehydration",
    "reagent": "20% H3PO4, 358 K",
    "note": "These are the NCERT conditions for 2-methylpropan-2-ol → 2-methylpropene. Tertiary alcohols generally dehydrate readily.",
    "exclude": false,
    "produces": "unknown",
    "scheme": [
      "R–CH2–C(OH)(R′)–R″",
      "R–CH=C(R′)–R″"
    ]
  },
  {
    "id": 40,
    "chapter": 7,
    "from": "alc1",
    "to": "ald",
    "name": "Controlled oxidation",
    "reagent": "PCC in CH2Cl2",
    "note": "Stops at the aldehyde stage. PCC is pyridinium chlorochromate.",
    "exclude": false
  },
  {
    "id": 41,
    "chapter": 7,
    "from": "alc1",
    "to": "ald",
    "name": "Catalytic dehydrogenation",
    "reagent": "Heated Cu, 573 K",
    "note": "Primary alcohol vapour loses H2 to give an aldehyde.",
    "exclude": false
  },
  {
    "id": 42,
    "chapter": 7,
    "from": "alc1",
    "to": "acid",
    "name": "Strong oxidation",
    "reagent": "Acidified K2Cr2O7 or KMnO4, heat",
    "note": "Oxidation can proceed through the aldehyde to the acid.",
    "exclude": false
  },
  {
    "id": 43,
    "chapter": 7,
    "from": "alc2",
    "to": "ket",
    "name": "Oxidation",
    "reagent": "Acidified K2Cr2O7, or CrO3",
    "note": "The carbon bearing OH becomes the carbonyl carbon.",
    "exclude": false
  },
  {
    "id": 44,
    "chapter": 7,
    "from": "alc2",
    "to": "ket",
    "name": "Catalytic dehydrogenation",
    "reagent": "Heated Cu, 573 K",
    "note": "Secondary alcohol vapour loses H2 to give a ketone.",
    "exclude": false
  },
  {
    "id": 45,
    "chapter": 7,
    "from": "alc3",
    "to": "alkene",
    "name": "Dehydration over copper",
    "reagent": "Heated Cu, 573 K",
    "note": "A tertiary alcohol dehydrates under these conditions.",
    "exclude": false,
    "produces": "unknown",
    "scheme": [
      "R–CH2–C(OH)(R′)–R″",
      "R–CH=C(R′)–R″"
    ]
  },
  {
    "id": 46,
    "chapter": 7,
    "from": "alc1",
    "to": "alkoxide",
    "name": "Alkoxide formation",
    "reagent": "Na metal",
    "note": "Hydrogen is released. The alcohol oxygen is deprotonated.",
    "exclude": false,
    "scheme": [
      "",
      "R–CH2–O⁻ Na⁺"
    ]
  },
  {
    "id": 47,
    "chapter": 7,
    "from": "alc1",
    "to": "ester",
    "name": "Esterification",
    "reagent": "Carboxylic acid, conc. H2SO4, heat",
    "note": "Reversible reaction with water as a by-product.",
    "exclude": false,
    "carbonChange": "var",
    "scheme": [
      "R′–CH2–OH",
      "R–C(=O)–O–CH2–R′"
    ]
  },
  {
    "id": 48,
    "chapter": 7,
    "from": "mg",
    "to": "alc1",
    "name": "Grignard addition to methanal",
    "reagent": "1. HCHO, dry ether  2. H3O⁺",
    "note": "The primary alcohol has one more carbon than the original R group.",
    "exclude": false,
    "carbonChange": 1,
    "scheme": [
      "",
      "R–CH2–OH"
    ]
  },
  {
    "id": 49,
    "chapter": 7,
    "from": "mg",
    "to": "alc2",
    "name": "Grignard addition to an aldehyde",
    "reagent": "1. R′CHO, dry ether  2. H3O⁺",
    "note": "Use an aldehyde other than methanal.",
    "exclude": true,
    "scheme": [
      "",
      "R–CH(OH)–R′"
    ]
  },
  {
    "id": 50,
    "chapter": 7,
    "from": "mg",
    "to": "alc3",
    "name": "Grignard addition to a ketone",
    "reagent": "1. R′COR″, dry ether  2. H3O⁺",
    "note": "Both groups from the ketone are present in the resulting alcohol.",
    "exclude": true,
    "scheme": [
      "",
      "R–C(OH)(R′)–R″"
    ]
  },
  {
    "id": 51,
    "chapter": 7,
    "from": "formaldehyde",
    "to": "alc1",
    "name": "Grignard addition",
    "reagent": "1. R–MgX, dry ether  2. H3O⁺",
    "note": "Methanal always gives a primary alcohol in this reaction.",
    "exclude": true,
    "carbonChange": "var"
  },
  {
    "id": 52,
    "chapter": 7,
    "from": "ald",
    "to": "alc2",
    "name": "Grignard addition",
    "reagent": "1. R′–MgX, dry ether  2. H3O⁺",
    "note": "Use an aldehyde other than methanal.",
    "exclude": true,
    "carbonChange": "var",
    "scheme": [
      "",
      "R–CH(OH)–R′"
    ]
  },
  {
    "id": 53,
    "chapter": 7,
    "from": "ket",
    "to": "alc3",
    "name": "Grignard addition",
    "reagent": "1. R″–MgX, dry ether  2. H3O⁺",
    "note": "A new carbon–carbon bond forms.",
    "exclude": true,
    "carbonChange": "var",
    "scheme": [
      "",
      "R–C(OH)(R′)–R″"
    ]
  },
  {
    "id": 54,
    "chapter": 7,
    "from": "etoh",
    "to": "diethyl",
    "name": "Intermolecular dehydration",
    "reagent": "Conc. H2SO4, 413 K",
    "note": "Use excess ethanol. Two molecules combine with loss of water.",
    "exclude": false,
    "carbonChange": 2
  },
  {
    "id": 55,
    "chapter": 7,
    "from": "alkoxide",
    "to": "ether",
    "name": "Williamson ether synthesis",
    "reagent": "Primary R′–X",
    "note": "Alkoxide attacks the carbon bearing X by SN2.",
    "exclude": false,
    "carbonChange": "var"
  },
  {
    "id": 56,
    "chapter": 7,
    "from": "ether",
    "to": "halo",
    "name": "Acidic ether cleavage",
    "reagent": "Hot excess HI or HBr",
    "note": "For a dialkyl ether, excess acid can convert both fragments to alkyl halides. Unsymmetrical ethers require site selection.",
    "exclude": true,
    "scheme": [
      "",
      "R–X + R′–X"
    ]
  },
  {
    "id": 57,
    "chapter": 7,
    "from": "ether",
    "to": "alc1",
    "name": "Acidic ether cleavage",
    "reagent": "1 equiv. HI or HBr",
    "note": "Alcohol class depends on R and R′. Attack usually occurs on the less hindered group when SN2 applies.",
    "exclude": true,
    "scheme": [
      "R–CH2–O–CH3",
      "R–CH2–OH + CH3–X"
    ]
  },
  {
    "id": 58,
    "chapter": 7,
    "from": "anisole",
    "to": "phenol",
    "name": "Cleavage of anisole",
    "reagent": "Hot HI",
    "note": "Cleavage gives phenol plus methyl iodide.",
    "exclude": false,
    "carbonChange": -1
  },
  {
    "id": 59,
    "chapter": 7,
    "from": "sulfonic",
    "to": "phenol",
    "name": "Alkali fusion",
    "reagent": "1. Fused NaOH  2. H⁺",
    "note": "Phenoxide forms in the fusion step.",
    "exclude": false
  },
  {
    "id": 60,
    "chapter": 7,
    "from": "cumene",
    "to": "phenol",
    "name": "Cumene process",
    "reagent": "1. O2 (air)  2. Dilute acid",
    "note": "Cumene hydroperoxide forms first. Propanone is a co-product.",
    "exclude": false,
    "carbonChange": -3
  },
  {
    "id": 61,
    "chapter": 7,
    "from": "cumene",
    "to": "acetone",
    "name": "Cumene process co-product",
    "reagent": "1. O2 (air)  2. Dilute acid",
    "note": "Phenol is the other product.",
    "exclude": true
  },
  {
    "id": 62,
    "chapter": 7,
    "from": "phenol",
    "to": "phenoxide",
    "name": "Acid–base reaction",
    "reagent": "Aqueous NaOH or Na metal",
    "note": "Na metal also releases hydrogen. Phenol reacts with aqueous NaOH.",
    "exclude": false
  },
  {
    "id": 63,
    "chapter": 7,
    "from": "phenoxide",
    "to": "phenol",
    "name": "Protonation",
    "reagent": "Dilute mineral acid",
    "note": "Protonates the phenoxide oxygen.",
    "exclude": false
  },
  {
    "id": 64,
    "chapter": 7,
    "from": "phenoxide",
    "to": "anisole",
    "name": "Williamson ether synthesis",
    "reagent": "CH3I",
    "note": "The methyl halide is the SN2 substrate.",
    "exclude": false
  },
  {
    "id": 65,
    "chapter": 7,
    "from": "phenoxide",
    "to": "salicylic",
    "name": "Kolbe–Schmitt reaction",
    "reagent": "1. CO2, heat, pressure  2. H⁺",
    "note": "Ortho carboxylation gives sodium salicylate, which is acidified to salicylic acid. NCERT calls the phenol reaction Kolbe’s reaction.",
    "exclude": false,
    "carbonChange": 1,
    "page": 20
  },
  {
    "id": 66,
    "chapter": 7,
    "from": "phenol",
    "to": "salicylaldehyde",
    "name": "Reimer–Tiemann reaction",
    "reagent": "1. CHCl3 / aqueous NaOH, heat  2. H3O⁺",
    "note": "Base generates dichlorocarbene from chloroform. Ring substitution occurs mainly ortho to O⁻. Hydrolysis of the dichloromethyl intermediate and acidification give salicylaldehyde.",
    "exclude": false,
    "carbonChange": 1,
    "page": 21
  },
  {
    "id": 67,
    "chapter": 7,
    "from": "phenol",
    "to": "tribromophenol",
    "name": "Bromination in water",
    "reagent": "Bromine water",
    "note": "White precipitate of 2,4,6-tribromophenol.",
    "exclude": false
  },
  {
    "id": 68,
    "chapter": 7,
    "from": "phenol",
    "to": "bromophenol",
    "name": "Controlled bromination",
    "reagent": "Br2 in CS2 or CHCl3, low temperature",
    "note": "Gives ortho and para monobromination, with para usually major.",
    "exclude": false
  },
  {
    "id": 69,
    "chapter": 7,
    "from": "phenol",
    "to": "nitrophenol",
    "name": "Mild nitration",
    "reagent": "Dilute HNO3, about 298 K",
    "note": "Gives ortho and para nitrophenols.",
    "exclude": false
  },
  {
    "id": 70,
    "chapter": 7,
    "from": "phenol",
    "to": "picric",
    "name": "Strong nitration",
    "reagent": "Conc. HNO3",
    "note": "Picric acid is 2,4,6-trinitrophenol. NCERT also describes sulphonation followed by nitration.",
    "exclude": false
  },
  {
    "id": 71,
    "chapter": 7,
    "from": "phenol",
    "to": "benzene",
    "name": "Reduction with zinc dust",
    "reagent": "Zn dust, heat",
    "note": "The OH group is removed.",
    "exclude": false
  },
  {
    "id": 72,
    "chapter": 7,
    "from": "phenol",
    "to": "quinone",
    "name": "Oxidation",
    "reagent": "Na2Cr2O7 / H2SO4",
    "note": "The textbook example gives p-benzoquinone.",
    "exclude": false
  },
  {
    "id": 73,
    "chapter": 7,
    "from": "anisole",
    "to": "bromoanisole",
    "name": "Electrophilic bromination",
    "reagent": "Br2 in ethanoic acid",
    "note": "The para isomer predominates. Anisole activates the ring.",
    "exclude": false
  },
  {
    "id": 74,
    "chapter": 7,
    "from": "anisole",
    "to": "nitroanisole",
    "name": "Nitration",
    "reagent": "Conc. HNO3 + conc. H2SO4",
    "note": "The methoxy group directs substitution ortho/para.",
    "exclude": false
  },
  {
    "id": 75,
    "chapter": 7,
    "from": "anisole",
    "to": "alkylanisole",
    "name": "Friedel–Crafts alkylation",
    "reagent": "R–X / anhydrous AlCl3",
    "note": "Ortho/para products form.",
    "exclude": false,
    "carbonChange": "var"
  },
  {
    "id": 76,
    "chapter": 7,
    "from": "anisole",
    "to": "acylanisole",
    "name": "Friedel–Crafts acylation",
    "reagent": "RCOCl / anhydrous AlCl3",
    "note": "Ortho/para products form.",
    "exclude": false
  },
  {
    "id": 77,
    "chapter": 7,
    "from": "methanol",
    "to": "formaldehyde",
    "name": "Catalytic dehydrogenation",
    "reagent": "Heated Cu, 573 K",
    "note": "Methanol gives methanal.",
    "exclude": false
  },
  {
    "id": 78,
    "chapter": 7,
    "from": "etoh",
    "to": "acetaldehyde",
    "name": "Controlled oxidation",
    "reagent": "PCC in CH2Cl2, or heated Cu at 573 K",
    "note": "Ethanal is also called acetaldehyde.",
    "exclude": false
  },
  {
    "id": 79,
    "chapter": 7,
    "from": "etoh",
    "to": "acetic",
    "name": "Strong oxidation",
    "reagent": "Acidified K2Cr2O7 or KMnO4, heat",
    "note": "Ethanol oxidises through ethanal to ethanoic acid.",
    "exclude": false
  },
  {
    "id": 80,
    "chapter": 7,
    "from": "benzylalcohol",
    "to": "benzaldehyde",
    "name": "Controlled oxidation",
    "reagent": "PCC in CH2Cl2",
    "note": "This is the benzylic primary alcohol example.",
    "exclude": false
  },
  {
    "id": 81,
    "chapter": 7,
    "from": "benzylalcohol",
    "to": "benzo",
    "name": "Strong oxidation",
    "reagent": "Acidified KMnO4, heat",
    "note": "Oxidation can proceed through benzaldehyde.",
    "exclude": false
  },
  {
    "id": 82,
    "chapter": 7,
    "from": "syngas",
    "to": "methanol",
    "name": "Industrial methanol synthesis",
    "reagent": "ZnO / Cr2O3, 573–673 K, 200–300 atm",
    "note": "CO + 2 H2 gives CH3OH.",
    "exclude": false,
    "page": 22
  },
  {
    "id": 83,
    "chapter": 8,
    "from": "acidcl",
    "to": "ald",
    "name": "Rosenmund reduction",
    "reagent": "H2 / Pd–BaSO4 (poisoned Pd)",
    "note": "Stops at aldehyde. Methanal cannot be prepared by this method.",
    "exclude": false,
    "page": 6
  },
  {
    "id": 84,
    "chapter": 8,
    "from": "cn",
    "to": "ald",
    "name": "Stephen reduction",
    "reagent": "1. SnCl2 / HCl  2. H2O",
    "note": "The iminium salt hydrolyses to the aldehyde. The CN carbon becomes the CHO carbon.",
    "exclude": false,
    "page": 6
  },
  {
    "id": 85,
    "chapter": 8,
    "from": "cn",
    "to": "ald",
    "name": "DIBAL-H partial reduction",
    "reagent": "1. DIBAL-H (diisobutylaluminium hydride)  2. H2O",
    "note": "The textbook example retains a separate carbon–carbon double bond.",
    "exclude": false,
    "page": 6
  },
  {
    "id": 86,
    "chapter": 8,
    "from": "ester",
    "to": "ald",
    "name": "Partial reduction of ester",
    "reagent": "1. DIBAL-H, low temperature  2. H3O⁺",
    "note": "The acyl portion becomes the aldehyde.",
    "exclude": false,
    "page": 6
  },
  {
    "id": 87,
    "chapter": 8,
    "from": "benzonitrile",
    "to": "benzaldehyde",
    "name": "Stephen reduction",
    "reagent": "1. SnCl2 / HCl  2. H2O",
    "note": "Benzonitrile becomes benzaldehyde without changing the aromatic ring.",
    "exclude": false,
    "page": 6
  },
  {
    "id": 88,
    "chapter": 8,
    "from": "toluene",
    "to": "benzaldehyde",
    "name": "Etard reaction",
    "reagent": "1. CrO2Cl2 in CS2  2. H3O⁺",
    "note": "Chromyl chloride oxidises the benzylic methyl group via a chromium complex.",
    "exclude": false,
    "page": 6
  },
  {
    "id": 89,
    "chapter": 8,
    "from": "toluene",
    "to": "benzaldehyde",
    "name": "Protected side-chain oxidation",
    "reagent": "1. CrO3 / acetic anhydride  2. H3O⁺",
    "note": "Benzylidene diacetate forms before hydrolysis.",
    "exclude": false
  },
  {
    "id": 90,
    "chapter": 8,
    "from": "toluene",
    "to": "benzalchloride",
    "name": "Side-chain dichlorination",
    "reagent": "Cl2, light",
    "note": "Dichlorination of the methyl group gives benzal chloride.",
    "exclude": false
  },
  {
    "id": 91,
    "chapter": 8,
    "from": "benzalchloride",
    "to": "benzaldehyde",
    "name": "Hydrolysis of geminal dichloride",
    "reagent": "H2O, heat",
    "note": "Gives benzaldehyde. The two chlorine atoms begin on the same benzylic carbon.",
    "exclude": false
  },
  {
    "id": 92,
    "chapter": 8,
    "from": "benzene",
    "to": "benzaldehyde",
    "name": "Gattermann–Koch formylation",
    "reagent": "CO + HCl, anhydrous AlCl3 / CuCl",
    "note": "Introduces a CHO group directly onto benzene.",
    "exclude": false,
    "carbonChange": 1,
    "page": 7
  },
  {
    "id": 93,
    "chapter": 8,
    "from": "alkyne",
    "to": "ket",
    "name": "Alkyne hydration",
    "reagent": "HgSO4, dilute H2SO4",
    "note": "Terminal alkynes other than ethyne give methyl ketones. Unsymmetrical internal alkynes can give mixtures.",
    "exclude": false
  },
  {
    "id": 94,
    "chapter": 8,
    "from": "ethyne",
    "to": "acetaldehyde",
    "name": "Hydration of ethyne",
    "reagent": "HgSO4, dilute H2SO4",
    "note": "The enol tautomerises to ethanal.",
    "exclude": false
  },
  {
    "id": 95,
    "chapter": 8,
    "from": "acidcl",
    "to": "ket",
    "name": "Acylation with an organocadmium reagent",
    "reagent": "(R′)2Cd, then hydrolysis",
    "note": "An acyl chloride becomes a ketone. NCERT prepares the organocadmium reagent from a Grignard reagent and CdCl2.",
    "exclude": false,
    "carbonChange": "var"
  },
  {
    "id": 96,
    "chapter": 8,
    "from": "benzene",
    "to": "acetophenone",
    "name": "Friedel–Crafts acylation",
    "reagent": "CH3COCl or (CH3CO)2O, anhydrous AlCl3",
    "note": "Acetylation gives acetophenone.",
    "exclude": false,
    "carbonChange": 2
  },
  {
    "id": 97,
    "chapter": 8,
    "from": "cn",
    "to": "ket",
    "name": "Grignard addition to nitrile",
    "reagent": "1. R′MgX, dry ether  2. H3O⁺",
    "note": "The imine intermediate hydrolyses to a ketone. The cyanide carbon becomes the carbonyl carbon.",
    "exclude": false,
    "carbonChange": "var",
    "page": 8
  },
  {
    "id": 98,
    "chapter": 8,
    "from": "ald",
    "to": "alc1",
    "name": "Carbonyl reduction",
    "reagent": "NaBH4 or LiAlH4; or H2 / Ni",
    "note": "The aldehyde carbon becomes CH2OH.",
    "exclude": false
  },
  {
    "id": 99,
    "chapter": 8,
    "from": "ket",
    "to": "alc2",
    "name": "Carbonyl reduction",
    "reagent": "NaBH4 or LiAlH4; or H2 / Ni",
    "note": "The ketone carbon becomes CH(OH).",
    "exclude": false
  },
  {
    "id": 100,
    "chapter": 8,
    "from": "acetaldehyde",
    "to": "etoh",
    "name": "Reduction of ethanal",
    "reagent": "NaBH4 or LiAlH4; or H2 / Ni",
    "note": "Gives ethanol.",
    "exclude": false
  },
  {
    "id": 101,
    "chapter": 8,
    "from": "benzaldehyde",
    "to": "benzylalcohol",
    "name": "Reduction of benzaldehyde",
    "reagent": "NaBH4 or LiAlH4; or H2 / Ni",
    "note": "Gives benzyl alcohol.",
    "exclude": false
  },
  {
    "id": 102,
    "chapter": 8,
    "from": "ald",
    "to": "alkane",
    "name": "Clemmensen reduction",
    "reagent": "Zn(Hg), conc. HCl",
    "note": "The aldehydic carbonyl becomes CH3 under acidic conditions.",
    "exclude": false,
    "page": 13,
    "scheme": [
      "",
      "R–CH3"
    ]
  },
  {
    "id": 103,
    "chapter": 8,
    "from": "ket",
    "to": "alkane",
    "name": "Clemmensen reduction",
    "reagent": "Zn(Hg), conc. HCl",
    "note": "The ketone carbonyl becomes CH2 under acidic conditions.",
    "exclude": false,
    "page": 13,
    "scheme": [
      "",
      "R–CH2–R′"
    ]
  },
  {
    "id": 104,
    "chapter": 8,
    "from": "ald",
    "to": "alkane",
    "name": "Wolff–Kishner reduction",
    "reagent": "1. NH2NH2  2. KOH or NaOH, ethylene glycol, heat",
    "note": "Basic medium. A hydrazone forms before nitrogen is lost. The terminal aldehyde carbon becomes CH3.",
    "exclude": false,
    "page": 13,
    "scheme": [
      "",
      "R–CH3"
    ]
  },
  {
    "id": 105,
    "chapter": 8,
    "from": "ket",
    "to": "alkane",
    "name": "Wolff–Kishner reduction",
    "reagent": "1. NH2NH2  2. KOH or NaOH, ethylene glycol, heat",
    "note": "Basic medium. A hydrazone forms before nitrogen is lost. The ketone carbonyl becomes CH2.",
    "exclude": false,
    "page": 13,
    "scheme": [
      "",
      "R–CH2–R′"
    ]
  },
  {
    "id": 106,
    "chapter": 8,
    "from": "ald",
    "to": "acid",
    "name": "Oxidation of aldehyde",
    "reagent": "KMnO4, K2Cr2O7 / H⁺ or HNO3",
    "note": "The aldehydic carbon becomes the carboxyl carbon.",
    "exclude": false
  },
  {
    "id": 107,
    "chapter": 8,
    "from": "ald",
    "to": "carboxylate",
    "name": "Tollens’ test",
    "reagent": "Fresh ammoniacal AgNO3, warm",
    "note": "Silver mirror. The organic product in the basic mixture is a carboxylate.",
    "exclude": false,
    "page": 13
  },
  {
    "id": 108,
    "chapter": 8,
    "from": "ald",
    "to": "carboxylate",
    "name": "Fehling’s test",
    "reagent": "Fehling A + B, warm",
    "note": "Aliphatic aldehydes generally give red Cu2O. Aromatic aldehydes usually do not.",
    "exclude": false,
    "page": 13
  },
  {
    "id": 109,
    "chapter": 8,
    "from": "benzaldehyde",
    "to": "benzo",
    "name": "Oxidation of benzaldehyde",
    "reagent": "KMnO4 or acidified K2Cr2O7",
    "note": "CHO becomes COOH.",
    "exclude": false
  },
  {
    "id": 110,
    "chapter": 8,
    "from": "acetaldehyde",
    "to": "acetic",
    "name": "Oxidation of ethanal",
    "reagent": "KMnO4 or acidified K2Cr2O7",
    "note": "The two-carbon skeleton is kept.",
    "exclude": false
  },
  {
    "id": 111,
    "chapter": 8,
    "from": "ket",
    "to": "acid",
    "name": "Oxidative cleavage",
    "reagent": "Strong oxidant such as hot KMnO4 or conc. HNO3",
    "note": "Cleavage can give a mixture of smaller acids. Product depends on the starting ketone.",
    "exclude": true
  },
  {
    "id": 112,
    "chapter": 8,
    "from": "ket",
    "to": "iodoform",
    "name": "Iodoform reaction",
    "reagent": "I2 / NaOH, warm",
    "note": "Requires a methyl ketone, RCOCH3. Yellow CHI3 and carboxylate form.",
    "exclude": true,
    "page": 14,
    "scheme": [
      "R–C(=O)–CH3",
      ""
    ]
  },
  {
    "id": 113,
    "chapter": 8,
    "from": "acetaldehyde",
    "to": "iodoform",
    "name": "Iodoform test",
    "reagent": "I2 / NaOH, warm",
    "note": "Ethanal gives yellow CHI3 and formate.",
    "exclude": true,
    "scheme": [
      "",
      "CHI3 + H–C(=O)–O⁻"
    ]
  },
  {
    "id": 114,
    "chapter": 8,
    "from": "etoh",
    "to": "iodoform",
    "name": "Iodoform test",
    "reagent": "I2 / NaOH, warm",
    "note": "Ethanol first oxidises to ethanal, then gives yellow CHI3 and formate.",
    "exclude": true,
    "scheme": [
      "",
      "CHI3 + H–C(=O)–O⁻"
    ]
  },
  {
    "id": 115,
    "chapter": 8,
    "from": "acetone",
    "to": "iodoform",
    "name": "Iodoform test",
    "reagent": "I2 / NaOH, warm",
    "note": "Propanone gives yellow CHI3 and acetate.",
    "exclude": true,
    "scheme": [
      "",
      "CHI3 + CH3–C(=O)–O⁻"
    ]
  },
  {
    "id": 116,
    "chapter": 8,
    "from": "alc2",
    "to": "iodoform",
    "name": "Iodoform test after oxidation",
    "reagent": "I2 / NaOH, warm",
    "note": "Requires the CH3–CH(OH)– group so oxidation yields a methyl ketone.",
    "exclude": true,
    "scheme": [
      "R–CH(OH)–CH3",
      ""
    ]
  },
  {
    "id": 117,
    "chapter": 8,
    "from": "ald",
    "to": "aldol",
    "name": "Aldol addition",
    "reagent": "Dilute NaOH, cold",
    "note": "Requires at least one α-H. Ethanal gives 3-hydroxybutanal.",
    "exclude": false,
    "carbonChange": "var"
  },
  {
    "id": 118,
    "chapter": 8,
    "from": "ket",
    "to": "aldol",
    "name": "Aldol addition",
    "reagent": "Dilute base",
    "note": "Requires at least one α-H. Propanone gives diacetone alcohol under suitable conditions.",
    "exclude": false,
    "carbonChange": "var"
  },
  {
    "id": 119,
    "chapter": 8,
    "from": "aldol",
    "to": "croton",
    "name": "Aldol condensation",
    "reagent": "Heat, often with dilute base",
    "note": "The β-hydroxy carbonyl loses water.",
    "exclude": false
  },
  {
    "id": 120,
    "chapter": 8,
    "from": "ald",
    "to": "croton",
    "name": "Crossed aldol condensation",
    "reagent": "Different aldehyde or ketone, dilute base, heat",
    "note": "If both partners have α-H, mixtures can result. Benzaldehyde as the electrophile cannot self-aldol.",
    "exclude": true
  },
  {
    "id": 121,
    "chapter": 8,
    "from": "benzaldehyde",
    "to": "benzylbenzoate",
    "name": "Cannizzaro reaction",
    "reagent": "Conc. NaOH or KOH",
    "note": "Aldehydes with no α-H disproportionate. Benzaldehyde gives benzyl alcohol and benzoate.",
    "exclude": true,
    "page": 16
  },
  {
    "id": 122,
    "chapter": 8,
    "from": "formaldehyde",
    "to": "cannmeth",
    "name": "Cannizzaro reaction",
    "reagent": "Conc. NaOH or KOH",
    "note": "Methanal gives methanol and formate.",
    "exclude": true,
    "page": 16
  },
  {
    "id": 123,
    "chapter": 8,
    "from": "ald",
    "to": "cyanohydrin",
    "name": "Nucleophilic addition",
    "reagent": "HCN with catalytic CN⁻",
    "note": "Adds H and CN across the carbonyl.",
    "exclude": false,
    "carbonChange": 1,
    "scheme": [
      "",
      "R–CH(OH)–C≡N"
    ]
  },
  {
    "id": 124,
    "chapter": 8,
    "from": "ket",
    "to": "cyanohydrin",
    "name": "Nucleophilic addition",
    "reagent": "HCN with catalytic CN⁻",
    "note": "Steric hindrance can make ketones less reactive.",
    "exclude": false,
    "carbonChange": 1
  },
  {
    "id": 125,
    "chapter": 8,
    "from": "ald",
    "to": "bisulfite",
    "name": "Bisulphite addition",
    "reagent": "Aqueous NaHSO3",
    "note": "The crystalline adduct can help purify an aldehyde. Acid or base regenerates the carbonyl.",
    "exclude": false,
    "scheme": [
      "",
      "R–CH(OH)–SO3⁻ Na⁺"
    ]
  },
  {
    "id": 126,
    "chapter": 8,
    "from": "ket",
    "to": "bisulfite",
    "name": "Bisulphite addition",
    "reagent": "Aqueous NaHSO3",
    "note": "Useful chiefly with less hindered ketones such as methyl ketones.",
    "exclude": true
  },
  {
    "id": 127,
    "chapter": 8,
    "from": "ald",
    "to": "hemi",
    "name": "Alcohol addition",
    "reagent": "R′OH, dry HCl catalyst",
    "note": "The product carries both OH and OR′ on the same carbon.",
    "exclude": false
  },
  {
    "id": 128,
    "chapter": 8,
    "from": "hemi",
    "to": "acetal",
    "name": "Acetal formation",
    "reagent": "More R′OH, dry HCl catalyst",
    "note": "Water is removed as acetal formation proceeds.",
    "exclude": false,
    "scheme": [
      "",
      "R–CH(OR′)2"
    ]
  },
  {
    "id": 129,
    "chapter": 8,
    "from": "acetal",
    "to": "ald",
    "name": "Acetal hydrolysis",
    "reagent": "Dilute aqueous acid",
    "note": "Aldehyde-derived acetals regenerate an aldehyde.",
    "exclude": true,
    "scheme": [
      "R–CH(OR′)2",
      ""
    ]
  },
  {
    "id": 130,
    "chapter": 8,
    "from": "acetal",
    "to": "ket",
    "name": "Ketal hydrolysis",
    "reagent": "Dilute aqueous acid",
    "note": "Ketone-derived ketals regenerate a ketone.",
    "exclude": true
  },
  {
    "id": 131,
    "chapter": 8,
    "from": "toluene",
    "to": "benzo",
    "name": "Side-chain oxidation",
    "reagent": "1. Alkaline KMnO4, heat  2. H⁺",
    "note": "Alkylbenzenes generally need a benzylic H for this reaction.",
    "exclude": false
  },
  {
    "id": 132,
    "chapter": 8,
    "from": "cn",
    "to": "amide",
    "name": "Partial nitrile hydrolysis",
    "reagent": "Controlled aqueous hydrolysis; NCERT Ex. 9.9(i) gives OH⁻",
    "note": "Stop at the amide stage. The acid-preparation section identifies it as the intermediate, and exercise 9.9(i) explicitly specifies partial alkaline hydrolysis.",
    "exclude": false,
    "page": 20
  },
  {
    "id": 133,
    "chapter": 8,
    "from": "cn",
    "to": "acid",
    "name": "Complete nitrile hydrolysis",
    "reagent": "Dilute HCl or H2SO4, heat",
    "note": "The CN carbon becomes the carboxyl carbon. This preserves the total carbon count of the nitrile.",
    "exclude": false,
    "page": 20
  },
  {
    "id": 134,
    "chapter": 8,
    "from": "cn",
    "to": "acid",
    "name": "Basic nitrile hydrolysis",
    "reagent": "1. Aqueous NaOH, heat  2. H⁺",
    "note": "Base produces a carboxylate first. Acid workup yields the free acid.",
    "exclude": false,
    "page": 20
  },
  {
    "id": 135,
    "chapter": 8,
    "from": "benzonitrile",
    "to": "benzo",
    "name": "Nitrile hydrolysis",
    "reagent": "Dilute HCl or H2SO4, heat",
    "note": "The nitrile carbon becomes the COOH carbon.",
    "exclude": false
  },
  {
    "id": 136,
    "chapter": 8,
    "from": "mg",
    "to": "acid",
    "name": "Carboxylation",
    "reagent": "1. CO2 (dry ice), dry ether  2. H3O⁺",
    "note": "Adds one carbon. An aryl Grignard gives an aromatic carboxylic acid.",
    "exclude": false,
    "carbonChange": 1
  },
  {
    "id": 137,
    "chapter": 8,
    "from": "acidcl",
    "to": "acid",
    "name": "Acyl chloride hydrolysis",
    "reagent": "H2O",
    "note": "A nucleophilic acyl substitution. HCl is released.",
    "exclude": false
  },
  {
    "id": 138,
    "chapter": 8,
    "from": "anhydride",
    "to": "acid",
    "name": "Anhydride hydrolysis",
    "reagent": "H2O",
    "note": "A symmetrical anhydride yields two equivalents of the same acid.",
    "exclude": false
  },
  {
    "id": 139,
    "chapter": 8,
    "from": "ester",
    "to": "acid",
    "name": "Acidic ester hydrolysis",
    "reagent": "Dilute aqueous H⁺, heat",
    "note": "Reversible. An alcohol is the co-product.",
    "exclude": false
  },
  {
    "id": 140,
    "chapter": 8,
    "from": "ester",
    "to": "carboxylate",
    "name": "Saponification",
    "reagent": "Aqueous NaOH, heat",
    "note": "Makes a carboxylate plus an alcohol. Acid workup is a separate step.",
    "exclude": false
  },
  {
    "id": 141,
    "chapter": 8,
    "from": "amide",
    "to": "acid",
    "name": "Amide hydrolysis",
    "reagent": "Dilute aqueous acid, heat",
    "note": "Under basic conditions, acidify the resulting carboxylate.",
    "exclude": false
  },
  {
    "id": 142,
    "chapter": 8,
    "from": "acid",
    "to": "carboxylate",
    "name": "Acid–base reaction",
    "reagent": "NaOH, Na2CO3 or NaHCO3",
    "note": "NaHCO3 and Na2CO3 liberate CO2. NaHCO3 distinguishes carboxylic acids from ordinary phenols.",
    "exclude": false
  },
  {
    "id": 143,
    "chapter": 8,
    "from": "carboxylate",
    "to": "acid",
    "name": "Acid workup",
    "reagent": "Dilute HCl or H2SO4",
    "note": "Protonates the carboxylate.",
    "exclude": false
  },
  {
    "id": 144,
    "chapter": 8,
    "from": "acid",
    "to": "acidcl",
    "name": "Acyl chloride formation",
    "reagent": "SOCl2, PCl5 or PCl3",
    "note": "SOCl2 gives gaseous HCl and SO2 by-products.",
    "exclude": false
  },
  {
    "id": 145,
    "chapter": 8,
    "from": "acid",
    "to": "anhydride",
    "name": "Dehydration",
    "reagent": "P2O5 or conc. H2SO4, heat",
    "note": "Applicable acids lose water to form an anhydride.",
    "exclude": true
  },
  {
    "id": 146,
    "chapter": 8,
    "from": "acid",
    "to": "ester",
    "name": "Fischer esterification",
    "reagent": "R′OH, conc. H2SO4, heat",
    "note": "Reversible. Excess alcohol or water removal favours ester formation.",
    "exclude": false,
    "carbonChange": "var"
  },
  {
    "id": 147,
    "chapter": 8,
    "from": "acidcl",
    "to": "ester",
    "name": "Alcoholysis",
    "reagent": "R′OH, often with pyridine",
    "note": "Pyridine can trap HCl.",
    "exclude": false,
    "carbonChange": "var"
  },
  {
    "id": 148,
    "chapter": 8,
    "from": "anhydride",
    "to": "ester",
    "name": "Alcoholysis",
    "reagent": "R′OH",
    "note": "An acid is the co-product.",
    "exclude": false,
    "carbonChange": "var"
  },
  {
    "id": 149,
    "chapter": 8,
    "from": "acid",
    "to": "amide",
    "name": "Amide formation",
    "reagent": "1. NH3  2. Heat",
    "note": "First gives ammonium carboxylate, which loses water on heating.",
    "exclude": false
  },
  {
    "id": 150,
    "chapter": 8,
    "from": "acidcl",
    "to": "amide",
    "name": "Ammonolysis of acyl chloride",
    "reagent": "Excess NH3",
    "note": "Extra ammonia neutralises HCl.",
    "exclude": false
  },
  {
    "id": 151,
    "chapter": 8,
    "from": "acid",
    "to": "alc1",
    "name": "Reduction of carboxylic acid",
    "reagent": "1. LiAlH4, dry ether  2. H3O⁺; or B2H6",
    "note": "NaBH4 does not reduce ordinary carboxylic acids under typical NCERT conditions.",
    "exclude": false
  },
  {
    "id": 152,
    "chapter": 8,
    "from": "ester",
    "to": "alc1",
    "name": "Ester reduction",
    "reagent": "1. LiAlH4, dry ether  2. H3O⁺",
    "note": "The acyl fragment gives a primary alcohol. The alkoxy fragment gives another alcohol.",
    "exclude": false,
    "scheme": [
      "",
      "R–CH2–OH + R′–OH"
    ]
  },
  {
    "id": 153,
    "chapter": 8,
    "from": "carboxylate",
    "to": "alkane",
    "name": "Soda-lime decarboxylation",
    "reagent": "NaOH / CaO, heat",
    "note": "Use the sodium salt. The alkane has one fewer carbon.",
    "exclude": false,
    "carbonChange": -1
  },
  {
    "id": 154,
    "chapter": 8,
    "from": "carboxylate",
    "to": "coupled",
    "name": "Kolbe electrolysis",
    "reagent": "Electrolysis of aqueous sodium or potassium carboxylate",
    "note": "R radicals couple after loss of CO2. Formate is a special case.",
    "exclude": true,
    "scheme": [
      "2 R–C(=O)–O⁻",
      ""
    ]
  },
  {
    "id": 155,
    "chapter": 8,
    "from": "acid",
    "to": "alphaacid",
    "name": "Hell–Volhard–Zelinsky reaction",
    "reagent": "1. Br2 or Cl2 / red P  2. H2O",
    "note": "Requires an α-H. Halogen substitutes on the α-carbon.",
    "exclude": false
  },
  {
    "id": 156,
    "chapter": 8,
    "from": "benzo",
    "to": "nitrobenzo",
    "name": "Electrophilic nitration",
    "reagent": "Conc. HNO3 + conc. H2SO4",
    "note": "COOH deactivates the ring and directs meta.",
    "exclude": false
  },
  {
    "id": 157,
    "chapter": 8,
    "from": "acetophenone",
    "to": "nitroacetophenone",
    "name": "Electrophilic nitration",
    "reagent": "Conc. HNO3 + conc. H2SO4",
    "note": "The acyl group directs meta.",
    "exclude": false
  },
  {
    "id": 158,
    "chapter": 9,
    "from": "no2",
    "to": "amine1",
    "name": "Nitro reduction",
    "reagent": "H2 / Ni, Pd or Pt; or Sn / HCl followed by base",
    "note": "Reduces NO2 to NH2 on the same carbon skeleton.",
    "exclude": false
  },
  {
    "id": 159,
    "chapter": 9,
    "from": "nitrobenzene",
    "to": "aniline",
    "name": "Nitrobenzene reduction",
    "reagent": "Sn / HCl or Fe / HCl, then NaOH; or H2 / Ni",
    "note": "Base frees aniline from its salt after acid reduction.",
    "exclude": false
  },
  {
    "id": 160,
    "chapter": 9,
    "from": "cn",
    "to": "amine1",
    "name": "Nitrile reduction",
    "reagent": "LiAlH4 then H2O; or H2 / Ni",
    "note": "The nitrile carbon becomes CH2. Compared with the haloalkane used to prepare the nitrile, the amine has one extra carbon.",
    "exclude": false,
    "page": 5,
    "scheme": [
      "",
      "R–CH2–NH2"
    ]
  },
  {
    "id": 161,
    "chapter": 9,
    "from": "amide",
    "to": "amine1",
    "name": "Amide reduction",
    "reagent": "1. LiAlH4, dry ether  2. H2O",
    "note": "RCONH2 → RCH2NH2. The carbon count is retained.",
    "exclude": false,
    "scheme": [
      "",
      "R–CH2–NH2"
    ]
  },
  {
    "id": 162,
    "chapter": 9,
    "from": "amide",
    "to": "amine1",
    "name": "Hofmann bromamide degradation",
    "reagent": "Br2 / aqueous NaOH",
    "note": "RCONH2 → RNH2. The carbonyl carbon is lost, giving an amine with one fewer carbon.",
    "exclude": false,
    "carbonChange": -1,
    "page": 6
  },
  {
    "id": 163,
    "chapter": 9,
    "from": "phthalimide",
    "to": "nphthalimide",
    "name": "Gabriel phthalimide synthesis · alkylation",
    "reagent": "Primary R–X",
    "note": "The potassium salt comes from phthalimide and ethanolic KOH. Aryl halides are unsuitable for this SN2 reaction.",
    "exclude": false
  },
  {
    "id": 164,
    "chapter": 9,
    "from": "nphthalimide",
    "to": "amine1",
    "name": "Gabriel phthalimide synthesis · hydrolysis",
    "reagent": "Aqueous NaOH or KOH, heat",
    "note": "Yields a primary aliphatic amine.",
    "exclude": false
  },
  {
    "id": 165,
    "chapter": 9,
    "from": "amine1",
    "to": "amine2",
    "name": "Further alkylation",
    "reagent": "R′–X, then base",
    "note": "Further alkylation often produces mixtures.",
    "exclude": true
  },
  {
    "id": 166,
    "chapter": 9,
    "from": "amine2",
    "to": "amine3",
    "name": "Further alkylation",
    "reagent": "R′–X, then base",
    "note": "Clearing the protonated product requires base.",
    "exclude": true
  },
  {
    "id": 167,
    "chapter": 9,
    "from": "amine3",
    "to": "quat",
    "name": "Quaternisation",
    "reagent": "R′–X",
    "note": "Forms a quaternary ammonium halide.",
    "exclude": false
  },
  {
    "id": 168,
    "chapter": 9,
    "from": "amine1",
    "to": "ammonium",
    "name": "Salt formation",
    "reagent": "Dilute HCl",
    "note": "The nitrogen lone pair accepts a proton.",
    "exclude": false
  },
  {
    "id": 169,
    "chapter": 9,
    "from": "ammonium",
    "to": "amine1",
    "name": "Liberate the free amine",
    "reagent": "Aqueous NaOH",
    "note": "Base deprotonates the alkylammonium ion.",
    "exclude": false
  },
  {
    "id": 170,
    "chapter": 9,
    "from": "amine1",
    "to": "subamide",
    "name": "N-Acylation",
    "reagent": "R′COCl or (R′CO)2O, pyridine",
    "note": "The N–H hydrogen is replaced by an acyl group.",
    "exclude": false,
    "scheme": [
      "",
      "R′–C(=O)–NH–R"
    ]
  },
  {
    "id": 171,
    "chapter": 9,
    "from": "amine2",
    "to": "tertiaryamide",
    "name": "N-Acylation",
    "reagent": "R′COCl or (R′CO)2O, pyridine",
    "note": "A secondary amine gives a tertiary amide.",
    "exclude": false
  },
  {
    "id": 172,
    "chapter": 9,
    "from": "amine1",
    "to": "nc",
    "name": "Carbylamine reaction",
    "reagent": "CHCl3 + alcoholic KOH, heat",
    "note": "A primary amine gives an isocyanide, R–N≡C. This test also works with primary aromatic amines.",
    "exclude": false
  },
  {
    "id": 173,
    "chapter": 9,
    "from": "aniline",
    "to": "phnc",
    "name": "Carbylamine reaction",
    "reagent": "CHCl3 + alcoholic KOH, heat",
    "note": "Phenyl isocyanide forms. The connectivity differs from benzonitrile.",
    "exclude": false,
    "carbonChange": 1
  },
  {
    "id": 174,
    "chapter": 9,
    "from": "amine1",
    "to": "alc1",
    "name": "Reaction with nitrous acid",
    "reagent": "NaNO2 + dilute HCl",
    "note": "Aliphatic diazonium ions are unstable and release N2. The alcohol can be accompanied by rearrangement products. Ethanamine gives ethanol.",
    "exclude": true,
    "scheme": [
      "CH3–CH2–NH2",
      "CH3–CH2–OH"
    ]
  },
  {
    "id": 175,
    "chapter": 9,
    "from": "amine1",
    "to": "hin1",
    "name": "Hinsberg test",
    "reagent": "Benzenesulphonyl chloride, aqueous alkali",
    "note": "Product dissolves in alkali owing to its acidic N–H, and precipitates on acidification.",
    "exclude": true,
    "page": 13
  },
  {
    "id": 176,
    "chapter": 9,
    "from": "amine2",
    "to": "hin2",
    "name": "Hinsberg test",
    "reagent": "Benzenesulphonyl chloride, aqueous alkali",
    "note": "Sulphonamide has no N–H and remains insoluble in alkali. A tertiary amine gives no sulphonamide.",
    "exclude": true,
    "page": 13
  },
  {
    "id": 177,
    "chapter": 9,
    "from": "aniline",
    "to": "diazo",
    "name": "Diazotisation",
    "reagent": "NaNO2 + HCl, 273–278 K",
    "note": "Use a primary aromatic amine. Cold conditions stabilise the diazonium solution.",
    "exclude": false,
    "page": 16
  },
  {
    "id": 178,
    "chapter": 9,
    "from": "diazo",
    "to": "benzonitrile",
    "name": "Sandmeyer cyanation",
    "reagent": "CuCN (often shown as CuCN / KCN)",
    "note": "N2 leaves. The CN group adds one carbon relative to aniline.",
    "exclude": false,
    "carbonChange": 1
  },
  {
    "id": 179,
    "chapter": 9,
    "from": "diazo",
    "to": "chlorobenzene",
    "name": "Sandmeyer chlorination",
    "reagent": "CuCl / HCl",
    "note": "The diazonium group is replaced by Cl.",
    "exclude": false
  },
  {
    "id": 180,
    "chapter": 9,
    "from": "diazo",
    "to": "bromobenzene",
    "name": "Sandmeyer bromination",
    "reagent": "CuBr / HBr",
    "note": "The diazonium group is replaced by Br.",
    "exclude": false
  },
  {
    "id": 181,
    "chapter": 9,
    "from": "diazo",
    "to": "chlorobenzene",
    "name": "Gattermann substitution",
    "reagent": "Cu powder + HCl",
    "note": "Represents a separate route from the CuCl-based Sandmeyer reaction.",
    "exclude": false
  },
  {
    "id": 182,
    "chapter": 9,
    "from": "diazo",
    "to": "bromobenzene",
    "name": "Gattermann substitution",
    "reagent": "Cu powder + HBr",
    "note": "Copper powder is used with the hydrogen halide.",
    "exclude": false
  },
  {
    "id": 183,
    "chapter": 9,
    "from": "diazo",
    "to": "iodobenzene",
    "name": "Iodide substitution",
    "reagent": "KI",
    "note": "Releases N2. No cuprous halide is needed.",
    "exclude": false
  },
  {
    "id": 184,
    "chapter": 9,
    "from": "diazo",
    "to": "fluorobenzene",
    "name": "Balz–Schiemann reaction",
    "reagent": "1. HBF4  2. Heat",
    "note": "Heat the diazonium tetrafluoroborate intermediate to obtain Ar–F.",
    "exclude": false
  },
  {
    "id": 185,
    "chapter": 9,
    "from": "diazo",
    "to": "nitrobenzene",
    "name": "Nitro substitution",
    "reagent": "1. HBF4  2. Aqueous NaNO2 / Cu, heat",
    "note": "Heat the diazonium tetrafluoroborate with sodium nitrite and copper.",
    "exclude": false
  },
  {
    "id": 186,
    "chapter": 9,
    "from": "diazo",
    "to": "benzene",
    "name": "Reductive deamination",
    "reagent": "H3PO2 / H2O or ethanol",
    "note": "Replaces the diazonium group with H.",
    "exclude": false
  },
  {
    "id": 187,
    "chapter": 9,
    "from": "diazo",
    "to": "phenol",
    "name": "Diazonium hydrolysis",
    "reagent": "Warm water",
    "note": "N2 is released.",
    "exclude": false
  },
  {
    "id": 188,
    "chapter": 9,
    "from": "diazo",
    "to": "azo",
    "name": "Azo coupling",
    "reagent": "Phenol / mild alkali, or aniline / mildly acidic medium",
    "note": "Coupling usually occurs para to OH or NH2 when that position is free.",
    "exclude": false,
    "carbonChange": 6
  },
  {
    "id": 189,
    "chapter": 9,
    "from": "aniline",
    "to": "acetanilide",
    "name": "Protect NH2 by acetylation",
    "reagent": "(CH3CO)2O, or CH3COCl / pyridine",
    "note": "Acylation moderates the activating effect of the amino group.",
    "exclude": false,
    "carbonChange": 2
  },
  {
    "id": 190,
    "chapter": 9,
    "from": "acetanilide",
    "to": "aniline",
    "name": "Deprotection",
    "reagent": "Aqueous acid or base, heat; free the amine",
    "note": "Hydrolyses the amide group.",
    "exclude": false,
    "carbonChange": -2
  },
  {
    "id": 191,
    "chapter": 9,
    "from": "aniline",
    "to": "tribromoaniline",
    "name": "Direct bromination",
    "reagent": "Bromine water, room temperature",
    "note": "White precipitate of 2,4,6-tribromoaniline.",
    "exclude": false
  },
  {
    "id": 192,
    "chapter": 9,
    "from": "acetanilide",
    "to": "bromoacetanilide",
    "name": "Controlled bromination",
    "reagent": "Br2 in ethanoic acid",
    "note": "Para substitution predominates.",
    "exclude": false
  },
  {
    "id": 193,
    "chapter": 9,
    "from": "bromoacetanilide",
    "to": "bromoaniline",
    "name": "Amide hydrolysis",
    "reagent": "H3O⁺, heat; then base",
    "note": "Removes the acetyl protecting group.",
    "exclude": false,
    "carbonChange": -2
  },
  {
    "id": 194,
    "chapter": 9,
    "from": "aniline",
    "to": "nitroanilines",
    "name": "Direct nitration",
    "reagent": "Conc. HNO3 + conc. H2SO4",
    "note": "A mixture forms, including substantial meta product due to anilinium formation. Oxidation can compete.",
    "exclude": true
  },
  {
    "id": 195,
    "chapter": 9,
    "from": "acetanilide",
    "to": "nitroacetanilide",
    "name": "Controlled nitration",
    "reagent": "Conc. HNO3 + conc. H2SO4, cold",
    "note": "Para is the major product.",
    "exclude": false
  },
  {
    "id": 196,
    "chapter": 9,
    "from": "nitroacetanilide",
    "to": "nitroaniline",
    "name": "Amide hydrolysis",
    "reagent": "H3O⁺, heat; then base",
    "note": "Removes the acetyl protecting group.",
    "exclude": false,
    "carbonChange": -2
  },
  {
    "id": 197,
    "chapter": 9,
    "from": "aniline",
    "to": "sulfanilic",
    "name": "Sulphonation",
    "reagent": "Conc. H2SO4, then heat at 453–473 K",
    "note": "Sulphanilic acid is represented as a zwitterion.",
    "exclude": false
  },
  {
    "id": 198,
    "chapter": 10,
    "from": "sucrose",
    "to": "glucose",
    "name": "Sucrose hydrolysis",
    "reagent": "Dilute acid or sucrase (invertase)",
    "note": "Produces equimolar glucose and fructose.",
    "exclude": false
  },
  {
    "id": 199,
    "chapter": 10,
    "from": "sucrose",
    "to": "fructose",
    "name": "Sucrose hydrolysis",
    "reagent": "Dilute acid or sucrase (invertase)",
    "note": "Glucose is the other product.",
    "exclude": false
  },
  {
    "id": 200,
    "chapter": 10,
    "from": "maltose",
    "to": "glucose",
    "name": "Maltose hydrolysis",
    "reagent": "H2O, maltase",
    "note": "One maltose gives two D-glucose molecules.",
    "exclude": false
  },
  {
    "id": 201,
    "chapter": 10,
    "from": "lactose",
    "to": "galactose",
    "name": "Lactose hydrolysis",
    "reagent": "H2O, lactase or dilute acid",
    "note": "D-glucose is the other product.",
    "exclude": false
  },
  {
    "id": 202,
    "chapter": 10,
    "from": "lactose",
    "to": "glucose",
    "name": "Lactose hydrolysis",
    "reagent": "H2O, lactase or dilute acid",
    "note": "D-galactose is the other product.",
    "exclude": false
  },
  {
    "id": 203,
    "chapter": 10,
    "from": "starch",
    "to": "glucose",
    "name": "Polysaccharide hydrolysis",
    "reagent": "Dilute H2SO4, 393 K, 2–3 atm",
    "note": "NCERT gives these conditions for commercial glucose preparation from starch.",
    "exclude": false
  },
  {
    "id": 204,
    "chapter": 10,
    "from": "glucose",
    "to": "gluconic",
    "name": "Mild oxidation",
    "reagent": "Bromine water",
    "note": "Oxidises the aldehyde end to a carboxyl group.",
    "exclude": false
  },
  {
    "id": 205,
    "chapter": 10,
    "from": "glucose",
    "to": "saccharic",
    "name": "Strong oxidation",
    "reagent": "HNO3",
    "note": "Oxidises both ends of the open-chain form to carboxyl groups.",
    "exclude": false
  },
  {
    "id": 206,
    "chapter": 10,
    "from": "glucose",
    "to": "hexane",
    "name": "Strong reduction",
    "reagent": "HI, prolonged heating",
    "note": "The n-hexane product is evidence for a straight six-carbon chain.",
    "exclude": false
  },
  {
    "id": 207,
    "chapter": 10,
    "from": "glucose",
    "to": "penta",
    "name": "Acetylation",
    "reagent": "(CH3CO)2O",
    "note": "Five hydroxyl groups are acetylated.",
    "exclude": false
  },
  {
    "id": 208,
    "chapter": 10,
    "from": "glucose",
    "to": "gulox",
    "name": "Oxime formation",
    "reagent": "NH2OH",
    "note": "Evidence of the reactive open-chain aldehyde form.",
    "exclude": false
  },
  {
    "id": 209,
    "chapter": 10,
    "from": "glucose",
    "to": "gulcn",
    "name": "Cyanohydrin formation",
    "reagent": "HCN",
    "note": "Adds across the carbonyl in the open-chain form.",
    "exclude": false,
    "carbonChange": 1
  },
  {
    "id": 210,
    "chapter": 10,
    "from": "aminoacid",
    "to": "peptide",
    "name": "Peptide bond formation",
    "reagent": "Condensation of α-amino and α-carboxyl groups",
    "note": "A peptide linkage is an amide bond. Water is formally lost.",
    "exclude": true
  },
  {
    "id": 211,
    "chapter": 10,
    "from": "peptide",
    "to": "aminoacid",
    "name": "Peptide hydrolysis",
    "reagent": "Aqueous acid + heat, or proteolytic enzymes",
    "note": "Cleaves peptide bonds. Complete hydrolysis gives constituent amino acids.",
    "exclude": false
  },
  {
    "id": 212,
    "chapter": 8,
    "from": "ald",
    "to": "oxime",
    "name": "Oxime formation",
    "reagent": "NH2OH",
    "note": "Condensation at the carbonyl group with loss of water.",
    "exclude": false,
    "scheme": [
      "",
      "R–CH=N–OH"
    ]
  },
  {
    "id": 213,
    "chapter": 8,
    "from": "ald",
    "to": "hydrazone",
    "name": "Hydrazone formation",
    "reagent": "NH2NH2",
    "note": "Condensation at the carbonyl group with loss of water.",
    "exclude": false,
    "scheme": [
      "",
      "R–CH=N–NH2"
    ]
  },
  {
    "id": 214,
    "chapter": 8,
    "from": "ald",
    "to": "phenylhydrazone",
    "name": "Phenylhydrazone formation",
    "reagent": "C6H5NHNH2",
    "note": "Condensation at the carbonyl group with loss of water.",
    "exclude": false,
    "scheme": [
      "",
      "R–CH=N–NH–Ph"
    ]
  },
  {
    "id": 215,
    "chapter": 8,
    "from": "ald",
    "to": "dnp",
    "name": "2,4-DNPH test",
    "reagent": "2,4-Dinitrophenylhydrazine, acidic medium",
    "note": "Yellow, orange or red precipitate of the 2,4-dinitrophenylhydrazone.",
    "exclude": false,
    "scheme": [
      "",
      "R–CH=N–NH–C6H3(NO2)2"
    ]
  },
  {
    "id": 216,
    "chapter": 8,
    "from": "ald",
    "to": "semicarbazone",
    "name": "Semicarbazone formation",
    "reagent": "NH2NHCONH2",
    "note": "Condensation at the carbonyl group with loss of water.",
    "exclude": false,
    "scheme": [
      "",
      "R–CH=N–NH–C(=O)–NH2"
    ]
  },
  {
    "id": 217,
    "chapter": 8,
    "from": "ald",
    "to": "imine",
    "name": "Imine formation",
    "reagent": "Primary amine, mild acid catalysis",
    "note": "Condensation at the carbonyl group with loss of water.",
    "exclude": false,
    "scheme": [
      "",
      "R–CH=N–R′"
    ]
  },
  {
    "id": 218,
    "chapter": 8,
    "from": "ket",
    "to": "oxime",
    "name": "Oxime formation",
    "reagent": "NH2OH",
    "note": "Condensation at the carbonyl group with loss of water.",
    "exclude": false
  },
  {
    "id": 219,
    "chapter": 8,
    "from": "ket",
    "to": "hydrazone",
    "name": "Hydrazone formation",
    "reagent": "NH2NH2",
    "note": "Condensation at the carbonyl group with loss of water.",
    "exclude": false
  },
  {
    "id": 220,
    "chapter": 8,
    "from": "ket",
    "to": "phenylhydrazone",
    "name": "Phenylhydrazone formation",
    "reagent": "C6H5NHNH2",
    "note": "Condensation at the carbonyl group with loss of water.",
    "exclude": false
  },
  {
    "id": 221,
    "chapter": 8,
    "from": "ket",
    "to": "dnp",
    "name": "2,4-DNPH test",
    "reagent": "2,4-Dinitrophenylhydrazine, acidic medium",
    "note": "Yellow, orange or red precipitate of the 2,4-dinitrophenylhydrazone.",
    "exclude": false
  },
  {
    "id": 222,
    "chapter": 8,
    "from": "ket",
    "to": "semicarbazone",
    "name": "Semicarbazone formation",
    "reagent": "NH2NHCONH2",
    "note": "Condensation at the carbonyl group with loss of water.",
    "exclude": false
  },
  {
    "id": 223,
    "chapter": 8,
    "from": "ket",
    "to": "imine",
    "name": "Imine formation",
    "reagent": "Primary amine, mild acid catalysis",
    "note": "Condensation at the carbonyl group with loss of water.",
    "exclude": false
  },
  {
    "id": 224,
    "chapter": 7,
    "from": "benzene",
    "to": "sulfonic",
    "name": "Sulphonation of benzene",
    "reagent": "Oleum (SO3 in H2SO4), heat",
    "note": "Introduces SO3H. Alkali fusion and acidification can then give phenol.",
    "exclude": false
  },
  {
    "id": 225,
    "chapter": 7,
    "from": "benzene",
    "to": "cumene",
    "name": "Alkylation to cumene",
    "reagent": "Propene, acid catalyst",
    "note": "Propene adds an isopropyl group to benzene. Cumene is an industrial precursor of phenol.",
    "exclude": false,
    "carbonChange": 3
  },
  {
    "id": 226,
    "chapter": 7,
    "from": "sucrose",
    "to": "etoh",
    "name": "Fermentation",
    "reagent": "Invertase, then zymase (yeast)",
    "note": "Sucrose first splits into glucose and fructose. Yeast converts the sugars into ethanol and CO2.",
    "exclude": true
  },
  {
    "id": 227,
    "chapter": 9,
    "from": "ethanamine",
    "to": "etoh",
    "name": "Aliphatic deamination",
    "reagent": "NaNO2 + dilute HCl",
    "note": "Ethanamine gives ethanol as shown in NCERT. The unstable aliphatic diazonium intermediate releases N2.",
    "exclude": false
  },
  {
    "id": 228,
    "chapter": 6,
    "from": "etoh",
    "to": "bromoethane",
    "name": "Substitution of OH by Br",
    "reagent": "HBr, or PBr3",
    "note": "Use a brominating reagent to obtain this specific haloalkane.",
    "exclude": false
  },
  {
    "id": 229,
    "chapter": 6,
    "from": "bromoethane",
    "to": "propanenitrile",
    "name": "Cyanide substitution",
    "reagent": "Alcoholic KCN",
    "note": "Carbon attack by CN⁻ adds one carbon to the skeleton.",
    "exclude": false,
    "carbonChange": 1,
    "page": 12
  },
  {
    "id": 230,
    "chapter": 8,
    "from": "propanenitrile",
    "to": "propanoic",
    "name": "Nitrile hydrolysis",
    "reagent": "Dilute HCl or H2SO4, heat",
    "note": "The cyanide carbon becomes the carboxyl carbon.",
    "exclude": false
  },
  {
    "id": 231,
    "chapter": 9,
    "from": "bromoethane",
    "to": "ethanamine",
    "name": "Ammonolysis",
    "reagent": "Excess alcoholic NH3, heat; then base",
    "note": "Excess ammonia favours the primary amine. Further alkylation can still occur.",
    "exclude": false
  },
  {
    "id": 232,
    "chapter": 7,
    "from": "benzaldehyde",
    "to": "phenylethanol",
    "name": "Grignard addition",
    "reagent": "1. CH3MgBr, dry ether  2. H3O⁺",
    "note": "Methyl adds to the aldehyde carbon. The acidic workup gives 1-phenylethanol, a secondary alcohol.",
    "exclude": false,
    "carbonChange": 1
  },
  {
    "id": 233,
    "chapter": 7,
    "from": "phenylethanol",
    "to": "acetophenone",
    "name": "Oxidation of secondary alcohol",
    "reagent": "PCC in CH2Cl2, or acidified K2Cr2O7",
    "note": "The CH(OH) group becomes C=O. The phenyl and methyl groups stay attached.",
    "exclude": false
  },
  {
    "id": 234,
    "chapter": 8,
    "from": "acetophenone",
    "to": "phenylethanol",
    "name": "Ketone reduction",
    "reagent": "NaBH4, then aqueous workup",
    "note": "Hydride reduces acetophenone to the secondary alcohol 1-phenylethanol.",
    "exclude": false
  },
  {
    "id": 235,
    "chapter": 8,
    "from": "benzo",
    "to": "benzoylchloride",
    "name": "Acyl chloride formation",
    "reagent": "SOCl2",
    "note": "Converts the carboxyl OH to Cl and releases SO2 and HCl.",
    "exclude": false
  },
  {
    "id": 236,
    "chapter": 8,
    "from": "benzoylchloride",
    "to": "benzaldehyde",
    "name": "Rosenmund reduction",
    "reagent": "H2 / Pd–BaSO4 (poisoned Pd)",
    "note": "The acyl chloride is reduced to the aldehyde.",
    "exclude": false,
    "page": 6
  },
  {
    "id": 237,
    "chapter": 8,
    "from": "benzoylchloride",
    "to": "benzamide",
    "name": "Ammonolysis",
    "reagent": "Excess NH3",
    "note": "Gives benzamide. Excess ammonia neutralises HCl.",
    "exclude": false
  },
  {
    "id": 238,
    "chapter": 8,
    "from": "benzoylchloride",
    "to": "benzophenone",
    "name": "Friedel–Crafts acylation",
    "reagent": "Benzene, anhydrous AlCl3; then H2O",
    "note": "Benzoylation of benzene gives the diaryl ketone benzophenone.",
    "exclude": false,
    "carbonChange": 6
  },
  {
    "id": 239,
    "chapter": 8,
    "from": "benzoylchloride",
    "to": "benzo",
    "name": "Hydrolysis",
    "reagent": "H2O",
    "note": "The acyl chloride reacts readily with water.",
    "exclude": false
  },
  {
    "id": 240,
    "chapter": 9,
    "from": "benzamide",
    "to": "aniline",
    "name": "Hofmann bromamide degradation",
    "reagent": "Br2 / aqueous NaOH",
    "note": "Loses the carbonyl carbon. The phenyl group remains bonded to nitrogen in the product.",
    "exclude": false,
    "carbonChange": -1,
    "page": 6
  },
  {
    "id": 241,
    "chapter": 8,
    "from": "benzamide",
    "to": "benzo",
    "name": "Amide hydrolysis",
    "reagent": "Dilute aqueous acid, heat",
    "note": "Hydrolysis replaces the amide NH2 with OH.",
    "exclude": false
  },
  {
    "id": 242,
    "chapter": 7,
    "from": "benzaldehyde",
    "to": "diphenylmethanol",
    "name": "Grignard addition",
    "reagent": "1. C6H5MgBr, dry ether  2. H3O⁺",
    "note": "Phenyl adds to the carbonyl carbon to give diphenylmethanol after workup.",
    "exclude": false,
    "carbonChange": 6
  },
  {
    "id": 243,
    "chapter": 7,
    "from": "diphenylmethanol",
    "to": "benzophenone",
    "name": "Oxidation of secondary alcohol",
    "reagent": "PCC in CH2Cl2, or acidified K2Cr2O7",
    "note": "The central CH(OH) group becomes C=O.",
    "exclude": false
  },
  {
    "id": 244,
    "chapter": 6,
    "from": "bromobenzene",
    "to": "phenylmgbr",
    "name": "Grignard formation",
    "reagent": "Mg, dry ether",
    "note": "Magnesium inserts between the phenyl group and bromine.",
    "exclude": false
  },
  {
    "id": 245,
    "chapter": 7,
    "from": "phenylmgbr",
    "to": "phenylethanol",
    "name": "Grignard addition to ethanal",
    "reagent": "1. CH3CHO, dry ether  2. H3O⁺",
    "note": "Ethanal supplies the two-carbon side chain. Acidic workup yields 1-phenylethanol.",
    "exclude": false,
    "carbonChange": 2
  },
  {
    "id": 246,
    "chapter": 8,
    "from": "phenylmgbr",
    "to": "benzo",
    "name": "Grignard carboxylation",
    "reagent": "1. CO2 (dry ice)  2. H3O⁺",
    "note": "The incoming CO2 supplies the carboxyl carbon.",
    "exclude": false,
    "carbonChange": 1
  },
  {
    "id": 247,
    "chapter": 8,
    "from": "acetone",
    "to": "propanol2",
    "name": "Ketone reduction",
    "reagent": "NaBH4, then aqueous workup",
    "note": "Propanone gives propan-2-ol.",
    "exclude": false
  },
  {
    "id": 248,
    "chapter": 7,
    "from": "propanol2",
    "to": "acetone",
    "name": "Oxidation of secondary alcohol",
    "reagent": "Acidified K2Cr2O7",
    "note": "Propan-2-ol gives propanone.",
    "exclude": false
  },
  {
    "id": 249,
    "chapter": 7,
    "from": "propanol2",
    "to": "propene",
    "name": "Dehydration",
    "reagent": "85% H3PO4, 440 K",
    "note": "NCERT’s secondary alcohol example. Water is eliminated to form propene.",
    "exclude": false
  },
  {
    "id": 250,
    "chapter": 7,
    "from": "propene",
    "to": "propanol2",
    "name": "Markovnikov hydration",
    "reagent": "H2O / dilute H2SO4",
    "note": "OH adds to the more substituted carbon.",
    "exclude": false
  },
  {
    "id": 251,
    "chapter": 7,
    "from": "propene",
    "to": "propanol1",
    "name": "Hydroboration–oxidation",
    "reagent": "1. BH3·THF  2. H2O2 / OH⁻",
    "note": "OH ends up on the terminal carbon.",
    "exclude": false
  },
  {
    "id": 252,
    "chapter": 7,
    "from": "ethene",
    "to": "etoh",
    "name": "Acid-catalysed hydration",
    "reagent": "H2O, acid catalyst",
    "note": "Addition of water across the double bond gives ethanol.",
    "exclude": false
  },
  {
    "id": 253,
    "chapter": 7,
    "from": "etoh",
    "to": "ethene",
    "name": "Dehydration",
    "reagent": "Conc. H2SO4, 443 K",
    "note": "At 413 K with excess ethanol, diethyl ether is favoured instead.",
    "exclude": false
  },
  {
    "id": 254,
    "chapter": 8,
    "from": "acetaldehyde",
    "to": "hydroxybutanal",
    "name": "Aldol addition",
    "reagent": "Cold dilute NaOH",
    "note": "Two ethanal molecules form the β-hydroxy aldehyde.",
    "exclude": false,
    "carbonChange": 2,
    "scheme": [
      "2 CH3–C(=O)–H",
      ""
    ]
  },
  {
    "id": 255,
    "chapter": 8,
    "from": "hydroxybutanal",
    "to": "crotonaldehyde",
    "name": "Aldol dehydration",
    "reagent": "Heat, dilute base",
    "note": "Loss of water gives the conjugated aldehyde.",
    "exclude": false
  },
  {
    "id": 256,
    "chapter": 8,
    "from": "mg",
    "to": "benzo",
    "name": "Grignard carboxylation · phenyl example",
    "reagent": "1. CO2 (dry ice)  2. H3O⁺",
    "note": "Use phenylmagnesium bromide, C6H5MgBr, as the Grignard reagent. Other Grignard reagents give other carboxylic acids.",
    "exclude": true,
    "scheme": [
      "Ph–Mg–Br",
      ""
    ]
  },
  {
    "id": 257,
    "chapter": 6,
    "from": "chlorobenzene",
    "to": "subaryl",
    "name": "Friedel–Crafts alkylation or acylation",
    "reagent": "RCl or RCOCl, anhydrous AlCl3",
    "note": "The textbook illustrates ortho and para ring substitution on chlorobenzene. The selected reagent determines the new alkyl or acyl group.",
    "exclude": true
  },
  {
    "id": 258,
    "chapter": 6,
    "from": "alc1",
    "to": "halo",
    "name": "Bromide preparation from alcohol",
    "reagent": "48% HBr or NaBr / H2SO4, heat",
    "note": "NaBr and sulfuric acid generate HBr. Constant-boiling 48% HBr is the textbook alternative.",
    "exclude": false,
    "produces": "primary",
    "page": 6,
    "scheme": [
      "",
      "R–CH2–X"
    ]
  },
  {
    "id": 259,
    "chapter": 6,
    "from": "alc1",
    "to": "iodo",
    "name": "Iodide preparation from alcohol",
    "reagent": "NaI or KI, 95% H3PO4, heat",
    "note": "Concentrated sulfuric acid oxidises HI to iodine. Orthophosphoric acid avoids this. Also see red phosphorus plus I2.",
    "exclude": false,
    "page": 6
  },
  {
    "id": 260,
    "chapter": 6,
    "from": "alc2",
    "to": "halo",
    "name": "Phosphorus trihalide substitution",
    "reagent": "PBr3 or red P / Br2",
    "note": "Phosphorus tribromide can be generated in situ. Alcohol oxygen is replaced by Br.",
    "exclude": false,
    "produces": "secondary",
    "page": 6,
    "scheme": [
      "",
      "R–CH(X)–R′"
    ]
  },
  {
    "id": 261,
    "chapter": 6,
    "from": "alc1",
    "to": "iodo",
    "name": "Phosphorus triiodide substitution",
    "reagent": "Red P / I2",
    "note": "PI3 is generated in situ. The alcohol is converted to the iodide.",
    "exclude": false,
    "page": 6
  },
  {
    "id": 262,
    "chapter": 6,
    "from": "halo",
    "to": "alc1",
    "name": "Water as a nucleophile",
    "reagent": "H2O",
    "note": "Table 6.4 lists solvolysis as well as aqueous hydroxide. Use a primary substrate for a primary alcohol. The relative rate depends on substrate and solvent.",
    "exclude": true,
    "page": 12,
    "scheme": [
      "R–CH2–X",
      ""
    ]
  },
  {
    "id": 263,
    "chapter": 6,
    "from": "halo",
    "to": "amine2",
    "name": "Alkylation of a primary amine",
    "reagent": "R′NH2, then base",
    "note": "Table 6.4. An amine nucleophile introduces one further alkyl group. Overalkylation can compete.",
    "exclude": true,
    "page": 12
  },
  {
    "id": 264,
    "chapter": 6,
    "from": "halo",
    "to": "amine3",
    "name": "Alkylation of a secondary amine",
    "reagent": "R′R″NH, then base",
    "note": "Table 6.4. A secondary amine gives a tertiary amine. Further quaternisation can compete.",
    "exclude": true,
    "page": 12
  },
  {
    "id": 265,
    "chapter": 6,
    "from": "halo",
    "to": "alkane",
    "name": "Hydride substitution",
    "reagent": "LiAlH4, then aqueous workup",
    "note": "Table 6.4. Replaces halogen by hydrogen without changing the carbon skeleton.",
    "exclude": false,
    "page": 12
  },
  {
    "id": 266,
    "chapter": 6,
    "from": "halo",
    "to": "coupled",
    "name": "Carbon nucleophile substitution",
    "reagent": "R′− M⁺",
    "note": "Table 6.4 lists coupling with an organometallic carbon nucleophile. Which organometallic reagent and substrate can be used depends on the reaction.",
    "exclude": true,
    "page": 12,
    "scheme": [
      "2 R–X",
      ""
    ]
  },
  {
    "id": 267,
    "chapter": 6,
    "from": "benzylchloride",
    "to": "benzylalcohol",
    "name": "Benzylic hydrolysis",
    "reagent": "Aqueous KOH",
    "note": "Textbook conversion from toluene via benzylic chlorination, and from benzyl chloride directly.",
    "exclude": false
  },
  {
    "id": 268,
    "chapter": 6,
    "from": "benzylalcohol",
    "to": "benzylchloride",
    "name": "Benzylic alcohol substitution",
    "reagent": "SOCl2",
    "note": "Use the alcohol-to-chloride conversion before cyanide substitution in the phenylacetic acid route.",
    "exclude": false
  },
  {
    "id": 269,
    "chapter": 6,
    "from": "benzylchloride",
    "to": "benzylcyanide",
    "name": "Benzylic cyanation",
    "reagent": "Alcoholic KCN",
    "note": "The nitrile carbon comes from cyanide; one carbon is added.",
    "exclude": false,
    "carbonChange": 1
  },
  {
    "id": 270,
    "chapter": 6,
    "from": "benzylcyanide",
    "to": "phenylacetic",
    "name": "Complete nitrile hydrolysis",
    "reagent": "Dilute aqueous acid, heat",
    "note": "Ph–CH2 stays attached to the nitrile carbon, which becomes COOH.",
    "exclude": false
  },
  {
    "id": 271,
    "chapter": 6,
    "from": "methylchloride",
    "to": "methanol",
    "name": "SN2 hydrolysis example",
    "reagent": "Aqueous NaOH",
    "note": "Methyl halide has no beta-carbon. Backside attack follows a second-order rate law.",
    "exclude": false,
    "page": 13
  },
  {
    "id": 272,
    "chapter": 6,
    "from": "phenoxide",
    "to": "phenetole",
    "name": "Williamson ether synthesis",
    "reagent": "C2H5Cl or C2H5Br",
    "note": "Use sodium phenoxide and a primary ethyl halide. The aryl carbon is outside the substitution step.",
    "exclude": false,
    "carbonChange": 2
  },
  {
    "id": 273,
    "chapter": 6,
    "from": "chloroform",
    "to": "phosgene",
    "name": "Slow air oxidation of chloroform",
    "reagent": "Air and light during storage",
    "note": "The textbook calls out this unwanted degradation. Chloroform is protected from light and air during storage.",
    "exclude": true,
    "page": 29
  },
  {
    "id": 274,
    "chapter": 6,
    "from": "ccl4",
    "to": "freon12",
    "name": "Swarts reaction · Freon-12",
    "reagent": "Metal fluoride; halogen exchange",
    "note": "NCERT names Swarts fluorination of tetrachloromethane as the preparation example.",
    "exclude": true,
    "page": 30
  },
  {
    "id": 275,
    "chapter": 7,
    "from": "alc1",
    "to": "ald",
    "name": "Anhydrous chromium oxidation",
    "reagent": "CrO3, anhydrous medium",
    "note": "NCERT also gives anhydrous CrO3 for stopping primary alcohol oxidation at the aldehyde.",
    "exclude": false,
    "page": 18
  },
  {
    "id": 276,
    "chapter": 7,
    "from": "alc3",
    "to": "acid",
    "name": "Oxidative carbon–carbon cleavage",
    "reagent": "Strong KMnO4 and elevated temperature",
    "note": "Tertiary alcohols resist ordinary oxidation. Under forcing conditions the carbon skeleton breaks and a mixture of smaller acids may result.",
    "exclude": true,
    "page": 18
  },
  {
    "id": 277,
    "chapter": 7,
    "from": "alc2",
    "to": "alkoxide",
    "name": "Alkoxide formation",
    "reagent": "Na or K metal",
    "note": "The O–H proton is replaced by a metal and hydrogen is evolved.",
    "exclude": false
  },
  {
    "id": 278,
    "chapter": 7,
    "from": "alc3",
    "to": "alkoxide",
    "name": "Alkoxide formation",
    "reagent": "Na or K metal",
    "note": "The group at oxygen is tertiary alkyl. The reaction releases hydrogen.",
    "exclude": false
  },
  {
    "id": 279,
    "chapter": 7,
    "from": "alc1",
    "to": "ester",
    "name": "Ester formation with acid chloride",
    "reagent": "R′COCl / pyridine",
    "note": "Pyridine traps HCl. The alcohol oxygen becomes the ester oxygen.",
    "exclude": false,
    "carbonChange": "var",
    "page": 16,
    "scheme": [
      "R′–CH2–OH",
      "R–C(=O)–O–CH2–R′"
    ]
  },
  {
    "id": 280,
    "chapter": 7,
    "from": "alc1",
    "to": "ester",
    "name": "Ester formation with acid anhydride",
    "reagent": "(R′CO)2O, catalytic H2SO4",
    "note": "The other half of the anhydride leaves as carboxylic acid.",
    "exclude": false,
    "carbonChange": "var",
    "page": 16,
    "scheme": [
      "R′–CH2–OH",
      "R–C(=O)–O–CH2–R′"
    ]
  },
  {
    "id": 281,
    "chapter": 7,
    "from": "phenol",
    "to": "phenylester",
    "name": "Phenol acylation",
    "reagent": "RCOCl / pyridine or (RCO)2O",
    "note": "Acylation is at the phenolic oxygen. Introducing CH3CO is acetylation.",
    "exclude": false,
    "page": 16
  },
  {
    "id": 282,
    "chapter": 7,
    "from": "salicylic",
    "to": "aspirin",
    "name": "Acetylation of salicylic acid",
    "reagent": "Acetic anhydride, acid catalyst",
    "note": "The phenolic OH is acetylated. The COOH group remains present.",
    "exclude": false,
    "carbonChange": 2,
    "page": 16
  },
  {
    "id": 283,
    "chapter": 7,
    "from": "phenol",
    "to": "phdisul",
    "name": "Disulphonation of phenol",
    "reagent": "Concentrated H2SO4",
    "note": "The textbook describes this as the first step of the improved picric-acid route.",
    "exclude": false,
    "page": 19
  },
  {
    "id": 284,
    "chapter": 7,
    "from": "phdisul",
    "to": "picric",
    "name": "Nitration of phenol disulphonic acid",
    "reagent": "Concentrated HNO3",
    "note": "The textbook contrasts this two-step preparation with low-yield direct nitration of phenol.",
    "exclude": false,
    "page": 19
  },
  {
    "id": 285,
    "chapter": 7,
    "from": "methylpropylether",
    "to": "propanol1",
    "name": "Unsymmetrical ether cleavage",
    "reagent": "Limited HBr, heat",
    "note": "Bromide attacks methyl by SN2. The other product is CH3Br.",
    "exclude": false,
    "carbonChange": -1,
    "page": 26
  },
  {
    "id": 286,
    "chapter": 7,
    "from": "methylpropylether",
    "to": "methylbromide",
    "name": "Unsymmetrical ether cleavage co-product",
    "reagent": "Limited HBr, heat",
    "note": "Methyl is the less hindered end. Propan-1-ol is the other organic product.",
    "exclude": true
  },
  {
    "id": 287,
    "chapter": 7,
    "from": "tertbutylmethyl",
    "to": "tertbutyliodide",
    "name": "Tertiary ether cleavage",
    "reagent": "Limited HI (1 equiv.), heat",
    "note": "The tertiary side cleaves by SN1 to give tert-butyl iodide and methanol. Excess HI can convert the methanol to iodomethane.",
    "exclude": false,
    "carbonChange": -1,
    "page": 26
  },
  {
    "id": 288,
    "chapter": 7,
    "from": "tertbutylmethyl",
    "to": "methanol",
    "name": "Tertiary ether cleavage co-product",
    "reagent": "Limited HI (1 equiv.), heat",
    "note": "The other product initially is tert-butyl iodide. Excess HI can convert the methanol to iodomethane.",
    "exclude": true
  },
  {
    "id": 289,
    "chapter": 7,
    "from": "anisole",
    "to": "methylid",
    "name": "Aryl ether cleavage co-product",
    "reagent": "HI, heat",
    "note": "Iodide attacks the methyl group. The aryl C–O bond stays intact and phenol forms.",
    "exclude": true,
    "page": 27
  },
  {
    "id": 290,
    "chapter": 7,
    "from": "styrene",
    "to": "phenylethanol",
    "name": "Acid-catalysed hydration",
    "reagent": "H2O, dilute H2SO4",
    "note": "Markovnikov hydration produces 1-phenylethanol. The benzylic carbon bears OH.",
    "exclude": false
  },
  {
    "id": 291,
    "chapter": 7,
    "from": "propanol1",
    "to": "propanoic",
    "name": "Strong oxidation",
    "reagent": "1. Alkaline KMnO4  2. H3O⁺",
    "note": "Alkaline oxidation initially forms propanoate.",
    "exclude": false
  },
  {
    "id": 292,
    "chapter": 7,
    "from": "cyclohexanol",
    "to": "cyclohexanone",
    "name": "Oxidation of a secondary alcohol",
    "reagent": "CrO3 or acidified K2Cr2O7",
    "note": "The ring carbon bearing OH becomes the carbonyl carbon.",
    "exclude": false
  },
  {
    "id": 293,
    "chapter": 8,
    "from": "alkene",
    "to": "acid",
    "name": "Oxidative cleavage to acids",
    "reagent": "Hot KMnO4, then acidification",
    "note": "NCERT includes oxidation of alkenes as a preparation method. An alkene carbon with a vinylic hydrogen can give an acid; substitution determines all fragments.",
    "exclude": true,
    "page": 20
  },
  {
    "id": 294,
    "chapter": 8,
    "from": "alkene",
    "to": "ald",
    "name": "Reductive ozonolysis",
    "reagent": "1. O3  2. Zn / H2O",
    "note": "The double bond is cleaved. Each carbon bearing hydrogen gives an aldehyde; an unsymmetrical alkene may give other products too.",
    "exclude": true,
    "page": 5
  },
  {
    "id": 295,
    "chapter": 8,
    "from": "alkene",
    "to": "ket",
    "name": "Reductive ozonolysis",
    "reagent": "1. O3  2. Zn / H2O",
    "note": "A double-bond carbon bearing two carbon substituents becomes a ketone.",
    "exclude": true,
    "page": 5
  },
  {
    "id": 296,
    "chapter": 8,
    "from": "hexenenitrile",
    "to": "hexenal",
    "name": "DIBAL-H partial reduction · textbook example",
    "reagent": "1. DIBAL-H  2. H2O",
    "note": "The nitrile becomes an aldehyde. The separate C=C bond stays intact in the illustrated example.",
    "exclude": false,
    "page": 6
  },
  {
    "id": 297,
    "chapter": 8,
    "from": "cn",
    "to": "carboxylate",
    "name": "Complete basic nitrile hydrolysis",
    "reagent": "Aqueous NaOH, heat",
    "note": "The amide intermediate hydrolyses to carboxylate. Acidification is a distinct step if a free acid is wanted.",
    "exclude": false,
    "page": 20
  },
  {
    "id": 298,
    "chapter": 8,
    "from": "formaldehyde",
    "to": "formic",
    "name": "Oxidation of methanal",
    "reagent": "Mild oxidising agent or biological oxidation",
    "note": "Methanal is oxidised to methanoic acid. Chapter 7 also discusses this sequence for methanol.",
    "exclude": false
  },
  {
    "id": 299,
    "chapter": 8,
    "from": "ket",
    "to": "cyclic_ketal",
    "name": "Ethylene glycol ketal formation",
    "reagent": "Ethylene glycol, dry HCl catalyst",
    "note": "A five-membered cyclic ketal forms. This protects the carbonyl until aqueous acidic hydrolysis.",
    "exclude": false,
    "carbonChange": 2,
    "page": 11
  },
  {
    "id": 300,
    "chapter": 8,
    "from": "cyclic_ketal",
    "to": "ket",
    "name": "Acidic ketal deprotection",
    "reagent": "Dilute aqueous acid",
    "note": "Hydrolysis regenerates the ketone and ethylene glycol.",
    "exclude": false,
    "carbonChange": -2,
    "page": 12
  },
  {
    "id": 301,
    "chapter": 8,
    "from": "ald",
    "to": "hydrazineimine",
    "name": "Carbonyl condensation with ammonia",
    "reagent": "NH3, mild acid catalyst",
    "note": "The textbook represents ammonia derivatives as H2N–Z. Imine formation is a reversible condensation; avoid strongly acidic conditions.",
    "exclude": true,
    "page": 12
  },
  {
    "id": 302,
    "chapter": 8,
    "from": "ket",
    "to": "hydrazineimine",
    "name": "Carbonyl condensation with ammonia",
    "reagent": "NH3, mild acid catalyst",
    "note": "This represents the Z = H case. Mild acidity assists dehydration; strong acid protonates the nucleophile.",
    "exclude": true,
    "page": 12
  },
  {
    "id": 303,
    "chapter": 8,
    "from": "acetophenone",
    "to": "ethylbenzene",
    "name": "Clemmensen reduction",
    "reagent": "Zn(Hg), conc. HCl",
    "note": "Acidic medium. The ketone carbon becomes CH2, and the phenyl and methyl groups remain attached.",
    "exclude": false,
    "page": 13
  },
  {
    "id": 304,
    "chapter": 8,
    "from": "acetophenone",
    "to": "ethylbenzene",
    "name": "Wolff–Kishner reduction",
    "reagent": "NH2NH2; then KOH or NaOH in ethylene glycol, heat",
    "note": "Basic medium. Hydrazone formation precedes nitrogen loss.",
    "exclude": false,
    "page": 13
  },
  {
    "id": 305,
    "chapter": 8,
    "from": "benzaldehyde",
    "to": "toluene",
    "name": "Clemmensen reduction",
    "reagent": "Zn(Hg), HCl",
    "note": "A terminal aldehyde carbon becomes CH3. The benzene ring remains as drawn.",
    "exclude": false,
    "page": 13
  },
  {
    "id": 306,
    "chapter": 8,
    "from": "benzaldehyde",
    "to": "toluene",
    "name": "Wolff–Kishner reduction",
    "reagent": "NH2NH2; then KOH / ethylene glycol, heat",
    "note": "The aldehyde becomes a methyl group.",
    "exclude": false,
    "page": 13
  },
  {
    "id": 307,
    "chapter": 8,
    "from": "hydroxybutanal",
    "to": "butanediol",
    "name": "Reduce the aldehyde end of an aldol",
    "reagent": "NaBH4, then aqueous workup",
    "note": "The earlier OH group remains. The aldehyde group becomes CH2OH.",
    "exclude": false
  },
  {
    "id": 308,
    "chapter": 8,
    "from": "crotonaldehyde",
    "to": "crotonic",
    "name": "Selective aldehyde oxidation",
    "reagent": "Tollens’ reagent, then acidification",
    "note": "Oxidise the aldehyde while retaining the C=C bond.",
    "exclude": false,
    "page": 30
  },
  {
    "id": 309,
    "chapter": 8,
    "from": "benzaldehyde",
    "to": "cinnamaldehyde",
    "name": "Crossed aldol condensation",
    "reagent": "Ethanal, dilute base; then heat",
    "note": "Ethanal supplies the enolate. Benzaldehyde has no α-H and is the electrophile.",
    "exclude": false,
    "carbonChange": 2
  },
  {
    "id": 310,
    "chapter": 8,
    "from": "cinnamaldehyde",
    "to": "phenylpropanol",
    "name": "Hydrogenation of double bond and aldehyde",
    "reagent": "H2 / Ni under suitable hydrogenation conditions",
    "note": "Reduce both side-chain unsaturations. The aromatic ring is retained in the intended conversion.",
    "exclude": false
  },
  {
    "id": 311,
    "chapter": 8,
    "from": "benzaldehyde",
    "to": "mandelonitrile",
    "name": "Cyanohydrin formation",
    "reagent": "HCN with catalytic CN⁻",
    "note": "Cyanide adds to benzaldehyde and introduces one new carbon.",
    "exclude": false,
    "carbonChange": 1,
    "page": 10
  },
  {
    "id": 312,
    "chapter": 8,
    "from": "mandelonitrile",
    "to": "mandelic",
    "name": "Hydrolysis of a cyanohydrin nitrile",
    "reagent": "Dilute aqueous acid, heat",
    "note": "The existing α-OH remains and the nitrile becomes COOH.",
    "exclude": false
  },
  {
    "id": 313,
    "chapter": 8,
    "from": "nitrobenzo",
    "to": "nitrobenzylalcohol",
    "name": "Chemoselective reduction of carboxylic acid",
    "reagent": "1. BH3·THF or diborane  2. Aqueous workup",
    "note": "Choose selective acid reduction. LiAlH4 can also reduce the aromatic nitro group and is unsuitable when NO2 must remain.",
    "exclude": false,
    "page": 30
  },
  {
    "id": 314,
    "chapter": 8,
    "from": "acetic",
    "to": "methylacetate",
    "name": "Fischer esterification",
    "reagent": "Methanol, catalytic conc. H2SO4, heat",
    "note": "The reversible esterification is favoured by removing water or using excess alcohol.",
    "exclude": false,
    "carbonChange": 1
  },
  {
    "id": 315,
    "chapter": 9,
    "from": "natphth",
    "to": "phthalimide",
    "name": "Gabriel synthesis · salt formation",
    "reagent": "Ethanolic KOH",
    "note": "The imide N–H is acidic. The potassium salt is the nucleophile in the next step.",
    "exclude": false,
    "page": 6
  },
  {
    "id": 316,
    "chapter": 9,
    "from": "benzylcyanide",
    "to": "phenylethylamine",
    "name": "Nitrile reduction",
    "reagent": "1. LiAlH4  2. H2O; or H2 / Ni",
    "note": "The nitrile carbon becomes CH2 next to NH2. It is retained.",
    "exclude": false,
    "page": 5
  },
  {
    "id": 317,
    "chapter": 9,
    "from": "benzamide",
    "to": "benzylamine",
    "name": "Amide reduction",
    "reagent": "1. LiAlH4, dry ether  2. H2O",
    "note": "The carbonyl carbon is retained as CH2. Contrast the one-carbon loss in Hofmann degradation.",
    "exclude": false
  },
  {
    "id": 318,
    "chapter": 9,
    "from": "benzylamine",
    "to": "benzylalcohol",
    "name": "Aliphatic deamination at a benzylic carbon",
    "reagent": "NaNO2 + dilute HCl",
    "note": "Even though it contains a benzene ring, the amine nitrogen is attached to CH2, so this behaves as an aliphatic amine.",
    "exclude": false
  },
  {
    "id": 319,
    "chapter": 9,
    "from": "acetic",
    "to": "acetamide",
    "name": "Amide formation",
    "reagent": "NH3, then heat",
    "note": "Ammonium ethanoate forms before dehydration.",
    "exclude": false
  },
  {
    "id": 320,
    "chapter": 9,
    "from": "acetamide",
    "to": "methanamine",
    "name": "Hofmann bromamide degradation",
    "reagent": "Br2 / aqueous NaOH",
    "note": "The carbonyl carbon is lost. Acetamide gives a one-carbon amine.",
    "exclude": false,
    "carbonChange": -1,
    "page": 6
  },
  {
    "id": 321,
    "chapter": 9,
    "from": "propanoic",
    "to": "propanamide",
    "name": "Amide formation",
    "reagent": "NH3, then heat",
    "note": "Ammonium propanoate forms first.",
    "exclude": false
  },
  {
    "id": 322,
    "chapter": 9,
    "from": "propanamide",
    "to": "ethanamine",
    "name": "Hofmann bromamide degradation",
    "reagent": "Br2 / aqueous NaOH",
    "note": "The carbonyl carbon is removed, giving the two-carbon amine.",
    "exclude": false,
    "carbonChange": -1,
    "page": 6
  },
  {
    "id": 323,
    "chapter": 9,
    "from": "propanenitrile",
    "to": "propylamine",
    "name": "Nitrile reduction",
    "reagent": "1. LiAlH4  2. H2O; or H2 / Ni",
    "note": "Reduction retains all three carbons.",
    "exclude": false,
    "page": 5
  },
  {
    "id": 324,
    "chapter": 9,
    "from": "propylamine",
    "to": "propanol1",
    "name": "Aliphatic deamination",
    "reagent": "NaNO2 + dilute HCl",
    "note": "The intended direct alcohol is propan-1-ol. Rearrangement and other products can occur, so this row is excluded from automatic routes.",
    "exclude": true
  },
  {
    "id": 325,
    "chapter": 9,
    "from": "diazo",
    "to": "benzene",
    "name": "Reductive deamination with ethanol",
    "reagent": "Ethanol, warm",
    "note": "The diazonium group is replaced by H. Ethanol is oxidised to ethanal.",
    "exclude": false,
    "page": 18
  },
  {
    "id": 326,
    "chapter": 10,
    "from": "dna",
    "to": "dna_parts",
    "name": "Complete hydrolysis of DNA",
    "reagent": "Hydrolysis of glycosidic and phosphate linkages",
    "note": "Products include 2-deoxy-D-ribose, phosphate and A, G, C, T bases. The textbook discusses products rather than a preparative recipe.",
    "exclude": true,
    "page": 17
  },
  {
    "id": 327,
    "chapter": 10,
    "from": "rna",
    "to": "rna_parts",
    "name": "Complete hydrolysis of RNA",
    "reagent": "Hydrolysis of glycosidic and phosphate linkages",
    "note": "Products include D-ribose, phosphate and A, G, C, U bases. Base quantities need not show equality between complementary pairs.",
    "exclude": true,
    "page": 17
  },
  {
    "id": 328,
    "chapter": 10,
    "from": "nucleoside",
    "to": "nucleotide",
    "name": "Nucleotide structure · phosphate ester",
    "reagent": "Phosphate attached to sugar, usually at 5′",
    "note": "A nucleoside is sugar plus base. Adding a phosphate group gives a nucleotide. This row describes the structural relationship.",
    "exclude": true,
    "page": 18
  },
  {
    "id": 329,
    "chapter": 10,
    "from": "nucleotide",
    "to": "dna",
    "name": "Phosphodiester linkage in DNA",
    "reagent": "3′–5′ phosphodiester linkage",
    "note": "DNA uses deoxyribonucleotides. This is a structural description, not a one-step laboratory conversion.",
    "exclude": true,
    "page": 19
  },
  {
    "id": 330,
    "chapter": 10,
    "from": "nucleotide",
    "to": "rna",
    "name": "Phosphodiester linkage in RNA",
    "reagent": "3′–5′ phosphodiester linkage",
    "note": "RNA uses ribonucleotides. This is a structural description, not a one-step laboratory conversion.",
    "exclude": true,
    "page": 19
  },
  {
    "id": 331,
    "chapter": 10,
    "from": "peptide",
    "to": "denatured",
    "name": "Protein denaturation",
    "reagent": "Heat or substantial changes in pH",
    "note": "Secondary and tertiary structure can be lost while peptide bonds and the primary sequence remain intact.",
    "exclude": true,
    "page": 14
  },
  {
    "id": 332,
    "chapter": 10,
    "from": "aminoacid",
    "to": "zwitterion",
    "name": "Internal proton transfer",
    "reagent": "Aqueous medium near the isoelectric pH",
    "note": "Proton transfer from COOH to NH2 gives COO⁻ and NH3⁺. pH determines the predominant charge form.",
    "exclude": true,
    "page": 12
  },
  {
    "id": 333,
    "chapter": 6,
    "from": "chloronitro_p",
    "to": "nitrophenol_p",
    "name": "Activated haloarene hydrolysis · one nitro group",
    "reagent": "1. NaOH, 443 K  2. H⁺",
    "note": "Specific example from the textbook figure. The para nitro group makes replacement of chlorine easier.",
    "exclude": false,
    "page": 24
  },
  {
    "id": 334,
    "chapter": 6,
    "from": "dinitrochloro",
    "to": "dinitrophenol",
    "name": "Activated haloarene hydrolysis · two nitro groups",
    "reagent": "1. NaOH, 368 K  2. H⁺",
    "note": "The textbook compares the lower temperature with the mono-nitro example and with chlorobenzene.",
    "exclude": false,
    "page": 24
  },
  {
    "id": 335,
    "chapter": 8,
    "from": "cyclohexene",
    "to": "adipic",
    "name": "Oxidative ring cleavage",
    "reagent": "Hot KMnO4 / H2SO4",
    "note": "Example 8.5(v). Cleavage of the double bond opens the ring to hexane-1,6-dioic acid.",
    "exclude": false,
    "page": 22
  },
  {
    "id": 336,
    "chapter": 8,
    "from": "ethylbenzene",
    "to": "benzo",
    "name": "Oxidation of an alkylbenzene side chain",
    "reagent": "1. Alkaline KMnO4, heat  2. H⁺",
    "note": "Exercises and intext conversions. The benzylic carbon is retained as COOH.",
    "exclude": false,
    "carbonChange": -1,
    "page": 22
  },
  {
    "id": 337,
    "chapter": 8,
    "from": "styrene",
    "to": "benzo",
    "name": "Oxidative alkene cleavage",
    "reagent": "Hot KMnO4, then acidification",
    "note": "Textbook intext 8.7. The vinylic carbon attached to phenyl becomes the carboxyl carbon.",
    "exclude": false,
    "carbonChange": -1,
    "page": 22
  },
  {
    "id": 338,
    "chapter": 8,
    "from": "acetophenone",
    "to": "benzo",
    "name": "Iodoform cleavage followed by acidification",
    "reagent": "1. I2 / NaOH  2. H⁺",
    "note": "A methyl ketone gives CHI3 and benzoate; protonate the benzoate to obtain benzoic acid.",
    "exclude": false,
    "carbonChange": -1,
    "page": 22
  },
  {
    "id": 339,
    "chapter": 8,
    "from": "methylchloride",
    "to": "ethanenitrile",
    "name": "Cyanide substitution · chloromethane example",
    "reagent": "Alcoholic KCN",
    "note": "CH3Cl gives CH3CN. The carbon from cyanide becomes the second carbon.",
    "exclude": false,
    "carbonChange": 1
  },
  {
    "id": 340,
    "chapter": 8,
    "from": "methylbromide",
    "to": "ethanenitrile",
    "name": "Cyanide substitution · bromomethane example",
    "reagent": "Alcoholic KCN",
    "note": "Used in the exercise route from bromomethane to propanone.",
    "exclude": false,
    "carbonChange": 1
  },
  {
    "id": 341,
    "chapter": 8,
    "from": "ethanenitrile",
    "to": "acetaldehyde",
    "name": "DIBAL-H partial reduction · ethanenitrile example",
    "reagent": "1. DIBAL-H  2. H2O",
    "note": "Example 8.1(iv). The nitrile carbon becomes the aldehyde carbon.",
    "exclude": false,
    "page": 8
  },
  {
    "id": 342,
    "chapter": 8,
    "from": "ethanenitrile",
    "to": "acetic",
    "name": "Complete nitrile hydrolysis",
    "reagent": "Dilute aqueous acid, heat",
    "note": "The nitrile carbon becomes the COOH carbon.",
    "exclude": false,
    "page": 20
  },
  {
    "id": 343,
    "chapter": 8,
    "from": "ethanenitrile",
    "to": "acetone",
    "name": "Grignard addition to ethanenitrile",
    "reagent": "1. CH3MgBr / dry ether  2. H3O⁺",
    "note": "The methyl addition is followed by imine hydrolysis to propanone.",
    "exclude": false,
    "carbonChange": 1
  },
  {
    "id": 344,
    "chapter": 9,
    "from": "ethanenitrile",
    "to": "ethanamine",
    "name": "Complete nitrile reduction",
    "reagent": "1. LiAlH4  2. H2O; or H2 / Ni",
    "note": "Both carbons are kept. Complete reduction gives the primary amine.",
    "exclude": false
  },
  {
    "id": 345,
    "chapter": 9,
    "from": "diazo",
    "to": "hydroxyazo",
    "name": "Azo coupling with phenol",
    "reagent": "Phenol in mildly alkaline solution",
    "note": "Phenol couples para to OH. The textbook describes an orange p-hydroxyazobenzene dye.",
    "exclude": false,
    "page": 18
  },
  {
    "id": 346,
    "chapter": 9,
    "from": "diazo",
    "to": "aminoazo",
    "name": "Azo coupling with aniline",
    "reagent": "Aniline in weakly acidic solution",
    "note": "Aniline couples para to NH2. The textbook describes a yellow p-aminoazobenzene dye.",
    "exclude": false,
    "page": 18
  },
  {
    "id": 347,
    "chapter": 6,
    "from": "chlorobenzene",
    "to": "chloronitro_p",
    "name": "Nitration · para product isolated",
    "reagent": "Conc. HNO3 / conc. H2SO4; then separate the para isomer",
    "note": "The nitration yields ortho and para isomers. Follow the isolated para product for hydrolysis to p-nitrophenol.",
    "exclude": false,
    "page": 26
  },
  {
    "id": 348,
    "chapter": 8,
    "from": "phthalic",
    "to": "anhydride",
    "name": "Cyclodehydration of an ortho dicarboxylic acid",
    "reagent": "Heat",
    "note": "Adjacent COOH groups can form the five-membered cyclic phthalic anhydride.",
    "exclude": false
  },
  {
    "id": 349,
    "chapter": 9,
    "from": "benzene",
    "to": "nitrobenzene",
    "name": "Nitration of benzene",
    "reagent": "Conc. HNO3 / conc. H2SO4, warm",
    "note": "Electrophilic aromatic substitution introduces NO2. Reduce the nitrobenzene in the next step to make aniline.",
    "exclude": false,
    "class11": true
  },
  {
    "id": 350,
    "chapter": 6,
    "from": "methane",
    "to": "methylchloride",
    "name": "Free-radical chlorination · methane example",
    "reagent": "Cl2, light",
    "note": "Use isolated chloromethane for the next step. Further chlorination can occur, so this arrow follows the monohalogenation product.",
    "exclude": false,
    "class11": true
  },
  {
    "id": 351,
    "chapter": 8,
    "from": "acetone",
    "to": "diacetone_alcohol",
    "name": "Aldol addition · propanone example",
    "reagent": "Ba(OH)2",
    "note": "Two propanone molecules form the six-carbon ketol in the NCERT example.",
    "exclude": false,
    "carbonChange": 3,
    "page": 15,
    "scheme": [
      "2 CH3–C(=O)–CH3",
      ""
    ]
  },
  {
    "id": 352,
    "chapter": 8,
    "from": "diacetone_alcohol",
    "to": "mesityl_oxide",
    "name": "Aldol dehydration · propanone example",
    "reagent": "Heat",
    "note": "The six-carbon ketol loses water and forms the conjugated ketone, 4-methylpent-3-en-2-one.",
    "exclude": false,
    "page": 15
  },
  {
    "id": 353,
    "chapter": 8,
    "from": "acetone",
    "to": "propanone_oxime",
    "name": "Oxime formation",
    "reagent": "NH2OH, mildly acidic medium",
    "note": "Hydroxylamine condenses with propanone. Both methyl groups stay attached to the former carbonyl carbon.",
    "exclude": false
  },
  {
    "id": 354,
    "chapter": 8,
    "from": "acetone",
    "to": "acetone_cyanohydrin",
    "name": "Cyanohydrin formation",
    "reagent": "HCN with catalytic CN⁻",
    "note": "Adds OH and CN at the former carbonyl carbon. The nitrile carbon increases the product's carbon count by one.",
    "exclude": false,
    "carbonChange": 1,
    "page": 10
  },
  {
    "id": 355,
    "chapter": 12,
    "from": "bromoethane",
    "to": "ethanethiol",
    "name": "Nucleophilic substitution by hydrosulphide",
    "reagent": "HS⁻",
    "note": "The hydrosulphide ion replaces Br at a primary carbon. Bromide leaves. This illustrates substitution in Exercise 8.14.",
    "exclude": false,
    "page": 38
  },
  {
    "id": 356,
    "chapter": 12,
    "from": "methylpropene",
    "to": "tertbutylchloride",
    "name": "Electrophilic addition of HCl",
    "reagent": "HCl",
    "note": "Protonation gives the tertiary carbocation. Chloride then bonds to that carbon. This illustrates addition in Exercise 8.14.",
    "exclude": false,
    "page": 38
  },
  {
    "id": 357,
    "chapter": 12,
    "from": "bromoethane",
    "to": "ethene",
    "name": "β-Elimination · bromoethane",
    "reagent": "Alcoholic KOH, heat",
    "note": "Removing Br and a β-hydrogen makes C=C. This is the elimination example in Exercise 8.14. The solvent distinguishes it from aqueous-base substitution.",
    "exclude": false,
    "page": 38,
    "produces": "terminal"
  },
  {
    "id": 358,
    "chapter": 13,
    "from": "halo",
    "to": "alkane",
    "name": "Reduction of an alkyl halide",
    "reagent": "Zn, dilute HCl",
    "note": "The halogen is replaced by hydrogen. NCERT excludes alkyl fluorides for this method.",
    "exclude": false,
    "page": 6
  },
  {
    "id": 359,
    "chapter": 13,
    "from": "methylchloride",
    "to": "methane",
    "name": "Reduction of chloromethane",
    "reagent": "Zn, dilute HCl",
    "note": "The one-carbon skeleton is preserved.",
    "exclude": false,
    "page": 6
  },
  {
    "id": 360,
    "chapter": 13,
    "from": "bromoethane",
    "to": "butane",
    "name": "Wurtz reaction · bromoethane",
    "reagent": "Na, dry ether",
    "note": "Two ethyl groups couple to form straight-chain butane. Mixed haloalkanes give a mixture.",
    "exclude": false,
    "page": 7,
    "carbonChange": 2,
    "scheme": [
      "2 CH3–CH2–Br",
      ""
    ]
  },
  {
    "id": 361,
    "chapter": 13,
    "from": "alkene",
    "to": "alkane",
    "name": "Catalytic hydrogenation of an alkene",
    "reagent": "H2, Ni, Pt or Pd",
    "note": "Hydrogen adds across C=C and the carbon skeleton is retained.",
    "exclude": false,
    "page": 6
  },
  {
    "id": 362,
    "chapter": 13,
    "from": "alkyne",
    "to": "alkane",
    "name": "Complete hydrogenation of an alkyne",
    "reagent": "Excess H2, Ni, Pt or Pd",
    "note": "Two equivalents of H2 reduce a triple bond fully. An alkene forms on the way to the alkane.",
    "exclude": false,
    "page": 6
  },
  {
    "id": 363,
    "chapter": 13,
    "from": "ethene",
    "to": "ethane",
    "name": "Hydrogenation of ethene",
    "reagent": "H2, Ni, Pt or Pd",
    "note": "The double bond is reduced to a single bond.",
    "exclude": false,
    "page": 6
  },
  {
    "id": 364,
    "chapter": 13,
    "from": "propene",
    "to": "propane",
    "name": "Hydrogenation of propene",
    "reagent": "H2, Ni, Pt or Pd",
    "note": "Hydrogenation retains the three-carbon chain.",
    "exclude": false,
    "page": 6
  },
  {
    "id": 365,
    "chapter": 13,
    "from": "ethyne",
    "to": "ethane",
    "name": "Complete hydrogenation of ethyne",
    "reagent": "Excess H2, Ni, Pt or Pd",
    "note": "Ethyne adds two equivalents of H2 to form ethane.",
    "exclude": false,
    "page": 23
  },
  {
    "id": 366,
    "chapter": 13,
    "from": "propyne",
    "to": "propane",
    "name": "Complete hydrogenation of propyne",
    "reagent": "Excess H2, Ni, Pt or Pd",
    "note": "The three-carbon chain is retained in the final alkane.",
    "exclude": false,
    "page": 23
  },
  {
    "id": 367,
    "chapter": 13,
    "from": "alkyne",
    "to": "alkene",
    "name": "Lindlar reduction",
    "reagent": "H2, Lindlar catalyst",
    "note": "Partial hydrogenation gives the cis alkene when cis/trans geometry is possible. Product geometry depends on the substrate.",
    "exclude": false,
    "page": 15
  },
  {
    "id": 368,
    "chapter": 13,
    "from": "alkyne",
    "to": "alkene",
    "name": "Dissolving-metal reduction",
    "reagent": "Na, liquid NH3",
    "note": "Internal alkynes give trans alkenes where geometrical isomerism is possible.",
    "exclude": false,
    "page": 15
  },
  {
    "id": 369,
    "chapter": 13,
    "from": "but2yne",
    "to": "cisbut2ene",
    "name": "Lindlar reduction · but-2-yne",
    "reagent": "H2, Lindlar catalyst",
    "note": "Both net additions are on the same face. Stop at cis-but-2-ene.",
    "exclude": false,
    "page": 15
  },
  {
    "id": 370,
    "chapter": 13,
    "from": "but2yne",
    "to": "transbut2ene",
    "name": "Dissolving-metal reduction · but-2-yne",
    "reagent": "Na, liquid NH3",
    "note": "The net anti addition gives trans-but-2-ene.",
    "exclude": false,
    "page": 15
  },
  {
    "id": 371,
    "chapter": 13,
    "from": "ethyne",
    "to": "ethene",
    "name": "Partial hydrogenation of ethyne",
    "reagent": "H2, Lindlar catalyst",
    "note": "Partial reduction stops at ethene. Ethene has no cis/trans isomers.",
    "exclude": false,
    "page": 15,
    "produces": "terminal"
  },
  {
    "id": 372,
    "chapter": 13,
    "from": "propyne",
    "to": "propene",
    "name": "Partial hydrogenation of propyne",
    "reagent": "H2, Lindlar catalyst",
    "note": "Partial reduction stops at propene. Propene has no cis/trans isomers.",
    "exclude": false,
    "page": 15,
    "produces": "terminal"
  },
  {
    "id": 373,
    "chapter": 13,
    "from": "di",
    "to": "alkene",
    "name": "Zinc dehalogenation",
    "reagent": "Zn",
    "note": "Remove one halogen from each of two neighbouring carbons to form C=C. The positions of those halogens determine the double bond.",
    "exclude": false,
    "page": 16,
    "produces": "unknown"
  },
  {
    "id": 374,
    "chapter": 13,
    "from": "di",
    "to": "alkyne",
    "name": "Double dehydrohalogenation",
    "reagent": "1. Alcoholic KOH  2. NaNH2, then water if needed",
    "note": "NCERT shows an alkenyl halide intermediate. The second elimination needs the stronger base, and a terminal product may be present first as an alkynide.",
    "exclude": false,
    "page": 22
  },
  {
    "id": 375,
    "chapter": 13,
    "from": "calciumcarbide",
    "to": "ethyne",
    "name": "Hydrolysis of calcium carbide",
    "reagent": "H2O",
    "note": "Water gives ethyne and calcium hydroxide.",
    "exclude": false,
    "page": 22
  },
  {
    "id": 376,
    "chapter": 13,
    "from": "ethyne",
    "to": "ethynide",
    "name": "Terminal alkyne deprotonation · ethyne",
    "reagent": "NaNH2",
    "note": "Removing one terminal H gives monosodium ethynide. The textbook also illustrates removal with sodium metal.",
    "exclude": false,
    "page": 22
  },
  {
    "id": 377,
    "chapter": 13,
    "from": "propyne",
    "to": "sodiumpropynide",
    "name": "Terminal alkyne deprotonation · propyne",
    "reagent": "NaNH2",
    "note": "Only the hydrogen directly bonded to the triple-bond carbon is removed. Sodium propynide forms.",
    "exclude": false,
    "page": 22,
    "scheme": [
      "",
      "CH3–C≡C⁻ Na⁺"
    ]
  },
  {
    "id": 378,
    "chapter": 13,
    "from": "alkyne",
    "to": "tetrahaloalkane",
    "name": "Halogen addition to an alkyne",
    "reagent": "Excess Br2 or Cl2",
    "note": "Two equivalents can add across the triple bond. With limited halogen, addition can stop at a dihaloalkene.",
    "exclude": false,
    "page": 23
  },
  {
    "id": 379,
    "chapter": 13,
    "from": "alkyne",
    "to": "gemdihalide",
    "name": "Hydrogen halide addition to an alkyne",
    "reagent": "Excess HX",
    "note": "Two equivalents of HX give a geminal dihalide. The generic product here shows ordinary ionic addition to a terminal alkyne.",
    "exclude": true,
    "page": 23,
    "scheme": [
      "R–C≡CH",
      ""
    ]
  },
  {
    "id": 380,
    "chapter": 13,
    "from": "ethyne",
    "to": "ethynedibromide",
    "name": "Hydrogen bromide addition · ethyne",
    "reagent": "2 equivalents HBr",
    "note": "First addition gives bromoethene. The second places both bromines on one carbon.",
    "exclude": false,
    "page": 23
  },
  {
    "id": 381,
    "chapter": 13,
    "from": "propyne",
    "to": "acetone",
    "name": "Hydration of propyne",
    "reagent": "HgSO4, dilute H2SO4, 333 K",
    "note": "Markovnikov hydration gives an enol that tautomerises to propanone.",
    "exclude": false,
    "page": 23
  },
  {
    "id": 382,
    "chapter": 13,
    "from": "alkene",
    "to": "alkylhydrogensulfate",
    "name": "Addition of sulphuric acid",
    "reagent": "Cold concentrated H2SO4",
    "note": "Electrophilic addition gives an alkyl hydrogen sulphate. An unsymmetrical alkene follows Markovnikov orientation under these conditions.",
    "exclude": false,
    "page": 18
  },
  {
    "id": 383,
    "chapter": 13,
    "from": "ethene",
    "to": "ethylhydrogensulfate",
    "name": "Addition of sulphuric acid · ethene",
    "reagent": "Cold concentrated H2SO4",
    "note": "Ethene gives ethyl hydrogen sulphate, which hydrolyses to ethanol.",
    "exclude": false,
    "page": 18
  },
  {
    "id": 384,
    "chapter": 13,
    "from": "ethylhydrogensulfate",
    "to": "etoh",
    "name": "Hydrolysis of ethyl hydrogen sulphate",
    "reagent": "H2O, heat",
    "note": "Hydrolysis gives ethanol and regenerates sulphuric acid.",
    "exclude": false,
    "page": 19
  },
  {
    "id": 385,
    "chapter": 13,
    "from": "alkene",
    "to": "vicdiol",
    "name": "Baeyer oxidation",
    "reagent": "Cold dilute alkaline KMnO4",
    "note": "Syn addition of two OH groups gives a vicinal diol. The purple permanganate colour is discharged.",
    "exclude": false,
    "page": 19
  },
  {
    "id": 386,
    "chapter": 13,
    "from": "ethene",
    "to": "glycol",
    "name": "Baeyer oxidation · ethene",
    "reagent": "Cold dilute alkaline KMnO4",
    "note": "Ethene forms ethane-1,2-diol.",
    "exclude": false,
    "page": 19
  },
  {
    "id": 387,
    "chapter": 13,
    "from": "cisbut2ene",
    "to": "acetaldehyde",
    "name": "Reductive ozonolysis · cis-but-2-ene",
    "reagent": "1. O3  2. Zn / H2O",
    "note": "Splitting the central double bond gives two ethanal molecules. The geometry is lost when the double bond is cleaved.",
    "exclude": false,
    "page": 19,
    "carbonChange": -2,
    "scheme": [
      "",
      "2 CH3–C(=O)–H"
    ]
  },
  {
    "id": 388,
    "chapter": 13,
    "from": "transbut2ene",
    "to": "acetaldehyde",
    "name": "Reductive ozonolysis · trans-but-2-ene",
    "reagent": "1. O3  2. Zn / H2O",
    "note": "Splitting the central double bond gives two ethanal molecules. The cis isomer gives the same fragments.",
    "exclude": false,
    "page": 19,
    "carbonChange": -2,
    "scheme": [
      "",
      "2 CH3–C(=O)–H"
    ]
  },
  {
    "id": 389,
    "chapter": 13,
    "from": "cisbut2ene",
    "to": "acetic",
    "name": "Oxidative cleavage · cis-but-2-ene",
    "reagent": "Acidified KMnO4",
    "note": "Each double-bond carbon bears a hydrogen. Oxidative cleavage gives two molecules of ethanoic acid.",
    "exclude": false,
    "page": 19,
    "carbonChange": -2,
    "scheme": [
      "",
      "2 CH3–C(=O)–OH"
    ]
  },
  {
    "id": 390,
    "chapter": 13,
    "from": "ethene",
    "to": "polyethene",
    "name": "Addition polymerisation · ethene",
    "reagent": "Suitable initiator or catalyst",
    "note": "The double bonds of many ethene molecules form the polyethene backbone. NCERT illustrates the high-pressure process.",
    "exclude": true,
    "page": 19,
    "scheme": [
      "n CH2=CH2",
      ""
    ]
  },
  {
    "id": 391,
    "chapter": 13,
    "from": "propene",
    "to": "polypropene",
    "name": "Addition polymerisation · propene",
    "reagent": "Suitable polymerisation catalyst",
    "note": "Many propene molecules form a chain with a methyl group on every other carbon of the backbone.",
    "exclude": true,
    "page": 20,
    "scheme": [
      "n CH2=CH–CH3",
      ""
    ]
  },
  {
    "id": 392,
    "chapter": 13,
    "from": "ethyne",
    "to": "polyacetylene",
    "name": "Linear polymerisation · ethyne",
    "reagent": "Suitable polymerisation conditions",
    "note": "Coupling many ethyne molecules leaves alternating single and double bonds along the polymer chain.",
    "exclude": true,
    "page": 23,
    "scheme": [
      "n H–C≡C–H",
      ""
    ]
  },
  {
    "id": 393,
    "chapter": 13,
    "from": "ethyne",
    "to": "benzene",
    "name": "Cyclotrimerisation of ethyne",
    "reagent": "Red-hot iron tube, 873 K",
    "note": "Three ethyne molecules form the six-carbon benzene ring.",
    "exclude": false,
    "page": 24,
    "carbonChange": 4,
    "scheme": [
      "3 H–C≡C–H",
      ""
    ]
  },
  {
    "id": 394,
    "chapter": 13,
    "from": "acetic",
    "to": "sodiumacetate",
    "name": "Formation of sodium ethanoate",
    "reagent": "Aqueous NaOH",
    "note": "Neutralisation gives the sodium salt used for soda-lime decarboxylation or Kolbe electrolysis.",
    "exclude": false,
    "page": 7
  },
  {
    "id": 395,
    "chapter": 13,
    "from": "sodiumacetate",
    "to": "methane",
    "name": "Soda-lime decarboxylation · sodium ethanoate",
    "reagent": "NaOH / CaO, heat",
    "note": "The carboxylate carbon is lost and the remaining methyl group becomes methane.",
    "exclude": false,
    "page": 7,
    "carbonChange": -1
  },
  {
    "id": 396,
    "chapter": 13,
    "from": "sodiumacetate",
    "to": "ethane",
    "name": "Kolbe electrolysis · sodium ethanoate",
    "reagent": "Electrolysis of aqueous sodium ethanoate",
    "note": "Two acetate groups lose CO2 at the anode and the two methyl radicals couple to make ethane.",
    "exclude": false,
    "page": 7,
    "scheme": [
      "2 CH3–C(=O)–O⁻ Na⁺",
      ""
    ]
  },
  {
    "id": 397,
    "chapter": 13,
    "from": "benzo",
    "to": "sodiumbenzoate",
    "name": "Formation of sodium benzoate",
    "reagent": "Aqueous NaOH",
    "note": "Neutralisation gives sodium benzoate and prepares it for soda-lime decarboxylation.",
    "exclude": false,
    "page": 27
  },
  {
    "id": 398,
    "chapter": 13,
    "from": "sodiumbenzoate",
    "to": "benzene",
    "name": "Soda-lime decarboxylation · sodium benzoate",
    "reagent": "NaOH / CaO, heat",
    "note": "The carboxylate group is replaced by hydrogen while the aromatic ring remains.",
    "exclude": false,
    "page": 27,
    "carbonChange": -1
  },
  {
    "id": 399,
    "chapter": 13,
    "from": "methane",
    "to": "methanol",
    "name": "Controlled oxidation of methane · methanol",
    "reagent": "O2, Cu, 523 K, 100 atm",
    "note": "NCERT gives this example for controlled catalytic oxidation of an alkane under specific conditions.",
    "exclude": true,
    "page": 10
  },
  {
    "id": 400,
    "chapter": 13,
    "from": "methane",
    "to": "formaldehyde",
    "name": "Controlled oxidation of methane · methanal",
    "reagent": "O2, molybdenum oxide, heat",
    "note": "This textbook example gives methanal and water under catalyst-specific conditions.",
    "exclude": true,
    "page": 10
  },
  {
    "id": 401,
    "chapter": 13,
    "from": "ethane",
    "to": "acetic",
    "name": "Controlled oxidation of ethane",
    "reagent": "O2, manganese acetate, heat",
    "note": "Controlled oxidation under the stated catalytic conditions gives ethanoic acid.",
    "exclude": true,
    "page": 10
  },
  {
    "id": 402,
    "chapter": 13,
    "from": "isobutane",
    "to": "tertbutanol",
    "name": "Oxidation at a tertiary C–H",
    "reagent": "KMnO4",
    "note": "NCERT illustrates oxidation of the tertiary C–H in 2-methylpropane to form 2-methylpropan-2-ol.",
    "exclude": true,
    "page": 10
  },
  {
    "id": 403,
    "chapter": 13,
    "from": "butane",
    "to": "isobutane",
    "name": "Alkane isomerisation",
    "reagent": "Anhydrous AlCl3, HCl, heat",
    "note": "Straight-chain butane isomerises to branched 2-methylpropane. The carbon count stays the same.",
    "exclude": false,
    "page": 10
  },
  {
    "id": 404,
    "chapter": 13,
    "from": "hexane",
    "to": "benzene",
    "name": "Aromatisation of hexane",
    "reagent": "Metal oxide on Al2O3, 773 K, 10–20 atm",
    "note": "Cyclisation and loss of H2 give benzene from a six-carbon straight chain. NCERT lists oxides of vanadium, molybdenum or chromium.",
    "exclude": false,
    "page": 10
  },
  {
    "id": 405,
    "chapter": 13,
    "from": "methane",
    "to": "syngas",
    "name": "Steam reforming of methane",
    "reagent": "Steam, Ni, 1273 K",
    "note": "Methane reacts with steam to give CO and H2. This industrial reaction is listed for reference.",
    "exclude": true,
    "page": 10
  },
  {
    "id": 406,
    "chapter": 13,
    "from": "benzene",
    "to": "toluene",
    "name": "Friedel–Crafts methylation",
    "reagent": "CH3Cl, anhydrous AlCl3",
    "note": "Electrophilic ring substitution introduces a methyl group. Further alkylation is possible.",
    "exclude": false,
    "page": 28,
    "carbonChange": 1
  },
  {
    "id": 407,
    "chapter": 13,
    "from": "benzene",
    "to": "ethylbenzene",
    "name": "Friedel–Crafts ethylation",
    "reagent": "CH3CH2Cl, anhydrous AlCl3",
    "note": "Electrophilic ring substitution introduces an ethyl group. Further alkylation is possible.",
    "exclude": false,
    "page": 28,
    "carbonChange": 2
  },
  {
    "id": 408,
    "chapter": 13,
    "from": "benzene",
    "to": "cumene",
    "name": "Friedel–Crafts alkylation · rearrangement",
    "reagent": "1-Chloropropane, anhydrous AlCl3",
    "note": "NCERT uses the formation of isopropylbenzene to illustrate rearrangement during Friedel–Crafts alkylation.",
    "exclude": true,
    "page": 28,
    "carbonChange": 3
  },
  {
    "id": 409,
    "chapter": 13,
    "from": "benzene",
    "to": "hexachlorobenzene",
    "name": "Exhaustive ring chlorination",
    "reagent": "Excess Cl2, anhydrous AlCl3",
    "note": "All six ring hydrogens are replaced in the textbook example. Compare this aromatic product with photochemical chlorine addition.",
    "exclude": true,
    "page": 29
  },
  {
    "id": 410,
    "chapter": 13,
    "from": "benzene",
    "to": "hexachlorocyclohexane",
    "name": "Photochemical addition of chlorine to benzene",
    "reagent": "Cl2, light",
    "note": "Three equivalents add across the ring and aromaticity is lost. The product is hexachlorocyclohexane (BHC).",
    "exclude": true,
    "page": 30
  },
  {
    "id": 411,
    "chapter": 13,
    "from": "benzene",
    "to": "cyclohexane",
    "name": "Hydrogenation of benzene",
    "reagent": "H2, Ni, high temperature and pressure",
    "note": "Complete addition of three equivalents of H2 gives cyclohexane.",
    "exclude": false,
    "page": 30
  },
  {
    "id": 412,
    "chapter": 13,
    "from": "methylchloride",
    "to": "ethane",
    "name": "Wurtz reaction · chloromethane",
    "reagent": "Na, dry ether",
    "note": "Two chloromethane molecules couple to make ethane.",
    "exclude": false,
    "page": 24,
    "carbonChange": 1,
    "scheme": [
      "2 CH3–Cl",
      ""
    ]
  },
  {
    "id": 413,
    "chapter": 13,
    "from": "ethane",
    "to": "chloroethane",
    "name": "Free-radical chlorination · ethane",
    "reagent": "Cl2, light",
    "note": "Replace one H with Cl. Isolate the monochlorination product for the next step because further chlorination can occur.",
    "exclude": false,
    "page": 24
  },
  {
    "id": 414,
    "chapter": 13,
    "from": "chloroethane",
    "to": "ethene",
    "name": "β-Elimination · chloroethane",
    "reagent": "Alcoholic KOH, heat",
    "note": "Loss of HCl produces ethene.",
    "exclude": false,
    "page": 24,
    "produces": "terminal"
  },
  {
    "id": 415,
    "chapter": 13,
    "from": "ethene",
    "to": "dibromoethane12",
    "name": "Bromine addition · ethene",
    "reagent": "Br2",
    "note": "Addition across the double bond gives the vicinal dibromide.",
    "exclude": false,
    "page": 24
  },
  {
    "id": 416,
    "chapter": 13,
    "from": "dibromoethane12",
    "to": "bromoethene",
    "name": "First dehydrohalogenation · dibromoethane",
    "reagent": "Alcoholic KOH, heat",
    "note": "Loss of one HBr produces the vinylic bromide shown in Problem 9.14.",
    "exclude": false,
    "page": 24
  },
  {
    "id": 417,
    "chapter": 13,
    "from": "bromoethene",
    "to": "ethyne",
    "name": "Second dehydrohalogenation · bromoethene",
    "reagent": "NaNH2, then H2O",
    "note": "The stronger base removes HBr from the vinylic bromide. Water restores neutral ethyne if ethynide forms.",
    "exclude": false,
    "page": 24
  }
];
