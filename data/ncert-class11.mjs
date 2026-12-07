// Pages refer to the chapter PDFs of NCERT Chemistry Part II, Class XI, reprint 2025–26.
// Shared reactions retain their Class 12 entries and also appear in Class 11 Hydrocarbons.
export const sharedHydrocarbonPages = {
  0: 8, 1: 17, 2: 18, 3: 16, 14: 16, 23: 7, 25: 28, 26: 28,
  35: 19, 37: 16, 38: 16, 39: 16, 71: 28, 93: 23, 94: 23,
  96: 29, 153: 7, 154: 7, 224: 28, 293: 19, 294: 19, 295: 19, 349: 28, 350: 8
};

function note(chapter, page, ref, kind, title, points, compound) {
  return {
    chapter, page, ref, kind, title,
    points: points.map(([label, text, steps]) => steps ? {label, text, steps} : {label, text}),
    compound
  };
}
const basics = (...details) => note(12, ...details);
const hydrocarbons = (...details) => note(13, ...details);

export const class11Notes = [
  basics(2, '§8.1–8.2', 'Structure', 'Carbon bonding and molecular shape', [
    ['sp³', 'Four bonding directions give an approximately tetrahedral arrangement, as at carbon in methane.'],
    ['sp²', 'Three coplanar bonding directions leave one unhybridised p orbital. Sideways overlap makes the π bond in ethene.'],
    ['sp', 'Two bonding directions give a linear arrangement. Two perpendicular p-orbital overlaps make the two π bonds in ethyne.'],
    ['σ and π bonds', 'A double bond is one σ and one π bond. A triple bond is one σ and two π bonds. Rotation about a double bond disrupts the π overlap.']
  ]),
  basics(3, '§8.3', 'Structure', 'How to read organic drawings', [
    ['Bond-line drawings', 'Each unlabelled corner or line end is a carbon. Add enough implicit hydrogens to bring its valence to four. Heteroatoms are written in.'],
    ['Condensed formulas', 'Read parentheses as branches. In CH3CH(CH3)CH3, the middle carbon is bonded to three methyl groups.'],
    ['Wedge and dash', 'A solid wedge points toward you and a dashed wedge points away from you. Plain lines lie in the drawing plane.']
  ]),
  basics(6, '§8.4', 'Classification', 'Chains, rings and functional groups', [
    ['Skeleton', 'Acyclic compounds have open chains. Cyclic compounds can have carbon-only rings or heteroatoms in the ring. Aromatic compounds have an aromatic electron system.'],
    ['Functional group', 'The functional group identifies characteristic reactions. For example, R–OH is an alcohol, Ar–OH a phenol, and R–COOH a carboxylic acid.'],
    ['Homologous series', 'Successive members with the same functional group differ by CH2, such as methanol, ethanol and propan-1-ol.']
  ]),
  basics(8, '§8.5.1–8.5.2', 'Nomenclature', 'Name an alkane in four steps', [
    ['Parent chain', 'Find the longest continuous chain. If equal-length choices remain, prefer the chain with more substituents.'],
    ['Numbering', 'Compare the two locant lists at the first point of difference. Use the direction that gives the lower number there.'],
    ['Prefixes', 'Name and alphabetise substituents. Use di-, tri- or tetra- for repeats and ignore those multiplicative prefixes when alphabetising.'],
    ['Example', 'CH3CH(CH3)CH2CH3 is 2-methylbutane. Separate numerals with commas and numerals from words with hyphens.']
  ]),
  basics(10, '§8.5.3', 'Nomenclature', 'Name a compound with a functional group', [
    ['Choose the suffix', 'Identify the principal functional group first. Include it in the parent and give it the appropriate suffix and lowest applicable locant.'],
    ['Unsaturation', 'Retain double and triple bonds in the parent name and number their positions using the chapter rules.'],
    ['Other groups', 'Express the remaining groups as prefixes. In 3-hydroxybutanal, aldehyde supplies the suffix and the hydroxyl appears as hydroxy-.']
  ]),
  basics(13, '§8.5.4', 'Nomenclature', 'Naming substituted benzene', [
    ['Two positions', 'Use 1,2 (ortho), 1,3 (meta) or 1,4 (para) for a disubstituted ring.'],
    ['Three or more', 'Use numbered locants. When a retained parent such as phenol provides the principal group, its substituted carbon is position 1.']
  ], 'benzene'),
  basics(15, '§8.6', 'Isomerism', 'Structural isomerism and stereoisomerism', [
    ['Chain and position', 'Chain isomers differ in the carbon skeleton. Position isomers keep the skeleton and shift a group or multiple bond.'],
    ['Functional and metamerism', 'Functional isomers have different functional groups. Metamers differ in the allocation of carbon groups around a polyvalent group, as in certain ethers.'],
    ['Stereoisomers', 'The atoms stay connected in the same order and differ in three-dimensional arrangement. The chapter distinguishes geometrical and optical isomerism.']
  ]),
  basics(16, '§8.7.1', 'Mechanism', 'Homolysis, heterolysis and reactive intermediates', [
    ['Homolysis', 'Each fragment takes one bond electron. Use half-headed arrows to show the formation of radicals.'],
    ['Heterolysis', 'One fragment takes both bond electrons. Use a full-headed curved arrow to show movement of the electron pair.'],
    ['Carbocations and carbanions', 'A simple carbocation has an electron-poor carbon with a vacant orbital. A carbanion has a lone pair and a negative charge on carbon.']
  ]),
  basics(17, '§8.7.2–8.7.3', 'Mechanism', 'Electrophiles, nucleophiles and curved arrows', [
    ['Nucleophile', 'Donates an electron pair. A lone pair, negative charge or π bond can supply those electrons.'],
    ['Electrophile', 'Accepts an electron pair. H⁺, carbocations and polarised carbonyl carbons are common examples.'],
    ['Arrow rule', 'Start at the electrons, such as a lone pair or bond. End where that pair forms a bond or becomes a lone pair.']
  ]),
  basics(19, '§8.7.4–8.7.5', 'Electronic effects', 'Inductive effect and acidity', [
    ['Through σ bonds', 'A polar group pulls or pushes electron density along a chain. The effect weakens with distance.'],
    ['−I and +I', 'Halogens withdraw inductively. Alkyl groups donate inductively relative to hydrogen.'],
    ['Acidity shortcut', 'Compare the conjugate bases. An electron-withdrawing group near the negative charge can stabilise the conjugate base and increase acidity.']
  ]),
  basics(20, '§8.7.6–8.7.7', 'Electronic effects', 'Resonance and the resonance effect', [
    ['Draw contributors', 'Keep the atoms fixed and move only electron pairs. Retain the overall charge. The real structure has delocalised electron density.'],
    ['Compare contributors', 'Favour complete octets, more bonding and less charge separation. When comparable, put negative charge on the more electronegative atom.'],
    ['+R and −R', 'A conjugated lone pair can donate by resonance, as in phenol. A conjugated nitro or carbonyl group can withdraw by resonance.']
  ]),
  basics(22, '§8.7.8–8.7.9', 'Electronic effects', 'Electromeric effect and hyperconjugation', [
    ['Electromeric effect', 'NCERT uses this term for temporary transfer of a π electron pair during attack. In +E transfer is toward the atom the reagent attacks. In −E it is away from that atom.'],
    ['Hyperconjugation', 'An adjacent C–H σ bond can overlap with a neighbouring vacant p orbital or π system. This can help stabilise carbocations and substituted alkenes.']
  ]),
  basics(23, '§8.7.10; Exercise 8.14', 'Mechanism', 'Four reaction types', [
    ['Substitution', 'One group replaces another, as when HS⁻ replaces Br in bromoethane.'],
    ['Addition', 'Groups add across a multiple bond, as when HCl adds to 2-methylpropene.'],
    ['Elimination', 'Two groups leave and a multiple bond forms. Alcoholic base can remove HBr from a haloalkane.'],
    ['Rearrangement', 'The skeleton or position of a group changes during the reaction. Look for a shift when a more stable intermediate can form.']
  ]),
  basics(24, '§8.8.1–8.8.3', 'Purification', 'Choose a purification method', [
    ['Sublimation', 'Use when the desired solid sublimes and the impurities remain behind.'],
    ['Crystallisation', 'Choose a solvent in which the compound dissolves readily when hot and poorly when cold.'],
    ['Simple or fractional distillation', 'Use simple distillation for sufficiently different boiling points. Use a fractionating column for liquids with closer boiling points.'],
    ['Reduced pressure', 'Lowering the pressure lowers the boiling point. This is useful for high-boiling liquids that decompose on strong heating.']
  ]),
  basics(26, '§8.8.3–8.8.4', 'Purification', 'Steam distillation and differential extraction', [
    ['Steam distillation', 'An immiscible, steam-volatile organic compound co-distils with water when their vapour pressures together reach atmospheric pressure.'],
    ['Differential extraction', 'Transfer the solute into a second immiscible liquid in which it is more soluble, then separate the layers. Several small portions can improve extraction.']
  ]),
  basics(27, '§8.8.5', 'Purification', 'Adsorption and partition chromatography', [
    ['Adsorption', 'The components differ in their attraction to a solid stationary phase. Column chromatography and thin-layer chromatography are common examples.'],
    ['Partition', 'The components distribute differently between stationary and mobile phases. In paper chromatography, water held by the paper is the stationary phase.'],
    ['TLC shortcut', 'Rf = distance travelled by the spot ÷ distance travelled by the solvent front. Measure both from the starting line.']
  ]),
  basics(29, '§8.9', 'Identification', 'Detecting carbon, hydrogen and elements by sodium fusion', [
    ['Carbon and hydrogen', 'Oxidation with CuO produces CO2 and H2O. CO2 turns limewater milky and water turns anhydrous copper sulphate blue.'],
    ['Nitrogen', 'Lassaigne’s extract converts covalently bound elements into water-soluble ionic salts. Cyanide from the fusion gives the Prussian blue test for nitrogen.'],
    ['Sulphur', 'Sulphide gives a violet colour with sodium nitroprusside or a black PbS precipitate with lead acetate.'],
    ['Nitrogen plus sulphur', 'Thiocyanate formed during fusion can give a blood-red colour with Fe³⁺.'],
    ['Halogens', 'Treat the extract with nitric acid before AgNO3 to remove interfering cyanide and sulphide. AgCl is white, AgBr pale yellow and AgI yellow.'],
    ['Phosphorus', 'Convert it to phosphate by oxidation. Ammonium molybdate gives a yellow phosphomolybdate precipitate under acidic conditions.']
  ]),
  basics(30, '§8.10.1', 'Quantitative analysis', 'Calculate carbon and hydrogen from combustion', [
    ['Carbon', 'Mass of C = (12/44) × mass of CO2. Divide by the sample mass and multiply by 100 for the percentage.'],
    ['Hydrogen', 'Mass of H = (2/18) × mass of H2O. Divide by the sample mass and multiply by 100.']
  ]),
  basics(31, '§8.10.2', 'Quantitative analysis', 'Nitrogen estimation by Dumas and Kjeldahl', [
    ['Dumas', 'Measure the nitrogen gas formed after removing carbon dioxide and water, then calculate its mass from the corrected gas volume.'],
    ['Kjeldahl', 'Convert nitrogen to ammonium sulphate, release NH3 with base and measure it by acid–base titration.'],
    ['Kjeldahl exceptions', 'The usual method does not measure nitrogen reliably in nitro and azo compounds or in compounds with nitrogen in a ring, such as pyridine.']
  ]),
  basics(34, '§8.10.3–8.10.6', 'Quantitative analysis', 'Halogens, sulphur, phosphorus and oxygen', [
    ['Carius halogen method', 'Use the mass of AgX and the fraction of X in that salt to calculate the mass of halogen in the sample.'],
    ['Sulphur and phosphorus', 'Sulphur can be weighed as BaSO4. Phosphorus can be weighed as ammonium phosphomolybdate or as Mg2P2O7 after the appropriate conversion.'],
    ['Oxygen', 'Calculate by difference when the other percentages are known. NCERT also describes converting oxygen in the sample to CO and then CO2 for direct estimation.']
  ]),
  hydrocarbons(1, '§9.1–9.2.1', 'Structure', 'Hydrocarbon families and the alkane series', [
    ['Alkanes', 'Saturated open-chain hydrocarbons have formula CnH2n+2. Chain isomerism begins with butane.'],
    ['Alkenes and alkynes', 'Acyclic compounds with one double bond have formula CnH2n. With one triple bond the formula is CnH2n−2.'],
    ['Arenes', 'Aromatic hydrocarbons include benzene and related compounds. Cycloalkanes and alkenes can have the same molecular formula with different structures.']
  ]),
  hydrocarbons(6, '§9.2.2', 'Preparation', 'Choosing an alkane preparation', [
    ['Hydrogenation', 'H2 with Ni, Pd or Pt reduces multiple bonds to single bonds.'],
    ['Wurtz', 'Two alkyl halides couple with sodium in dry ether. Identical partners give a symmetrical alkane. Different partners can give a mixture.'],
    ['Soda lime', 'Sodium carboxylate heated with soda lime gives an alkane with one fewer carbon.'],
    ['Kolbe electrolysis', 'Carboxylates lose CO2 at the anode and couple. Acetate gives ethane.']
  ], 'alkane'),
  hydrocarbons(7, '§9.2.3; §9.3.5; §9.4.4', 'Physical properties', 'Boiling points, branching and solubility', [
    ['Within a series', 'Boiling points generally rise as carbon chains grow. Branching lowers the boiling point of isomeric alkanes by reducing intermolecular contact.'],
    ['Polarity', 'Hydrocarbons dissolve poorly in water and generally dissolve in nonpolar organic solvents. Cis and trans alkenes can have different dipole moments and boiling points.']
  ]),
  hydrocarbons(8, '§9.2.3', 'Mechanism', 'Free-radical chlorination of methane', [
    ['Initiation', 'Light splits Cl2 into two chlorine radicals.'],
    ['Propagation', 'Cl· takes H from methane. The methyl radical takes Cl from Cl2 and releases a new Cl·.'],
    ['Termination', 'Two radicals combine. Two methyl radicals produce ethane. Further chlorination also gives more highly chlorinated methanes.']
  ], 'methane'),
  hydrocarbons(9, '§9.2.3', 'Reactions', 'Alkane combustion, oxidation and reforming', [
    ['Combustion', 'Complete combustion produces CO2 and H2O. Limited oxygen can give CO and soot.'],
    ['Controlled oxidation', 'The products depend on the catalyst and conditions. NCERT illustrates methane giving methanol or methanal under different conditions.'],
    ['Isomerisation and reforming', 'AlCl3/HCl branches straight chains. Suitable oxide catalysts can reform longer straight-chain alkanes into arenes.'],
    ['Cracking', 'High temperatures break long chains into mixtures of shorter alkanes and alkenes.']
  ], 'alkane'),
  hydrocarbons(11, '§9.2.4', 'Conformations', 'Ethane in a Newman projection', [
    ['Staggered', 'View down the C–C bond. The back C–H bonds sit between the front C–H bonds. This is the lower-energy conformation.'],
    ['Eclipsed', 'The front and back bonds line up. Repulsion between their bonding electron pairs gives torsional strain.'],
    ['Shortcut', 'The two conformations interconvert by rotating about the C–C σ bond.']
  ]),
  hydrocarbons(13, '§9.3.1–9.3.3', 'Isomerism', 'Which alkenes can have cis and trans forms?', [
    ['Check both carbons', 'Each alkene carbon must have two different substituents for geometrical isomerism. Terminal CH2= groups fail this test.'],
    ['Example', 'But-2-ene has cis and trans forms. But-1-ene does not because its terminal carbon has two hydrogen atoms.'],
    ['Naming', 'Use a parent that includes C=C and locate the double bond. The double bond is a σ bond plus a π bond.']
  ], 'alkene'),
  hydrocarbons(15, '§9.3.4', 'Preparation', 'Making alkenes by reduction or elimination', [
    ['From alkynes', 'Lindlar catalyst gives cis alkenes on partial hydrogenation. Sodium in liquid ammonia gives trans alkenes where cis/trans is possible.'],
    ['From haloalkanes', 'Hot alcoholic base removes HX. An accessible β-H is required. When regioisomers compete, the more substituted alkene often predominates.'],
    ['From vicinal dihalides or alcohols', 'Zn removes the two halogens from neighbouring carbons. Acid and heat remove water from an alcohol.']
  ], 'alkene'),
  hydrocarbons(17, '§9.3.5', 'Selectivity', 'Markovnikov addition and the peroxide effect', [
    ['Ordinary HX addition', 'For a simple unsymmetrical alkene, H adds to the carbon already bearing more H atoms. Check which carbocation forms before placing X.'],
    ['HBr with peroxide', 'A radical pathway puts Br at the less substituted end. NCERT limits the peroxide effect to HBr.'],
    ['Other additions', 'Br2 gives a vicinal dibromide. Water with acid gives an alcohol, and cold concentrated H2SO4 gives an alkyl hydrogen sulphate.']
  ], 'propene'),
  hydrocarbons(19, '§9.3.5', 'Reactions', 'Baeyer’s test, ozonolysis and polymerisation', [
    ['Baeyer’s reagent', 'Cold dilute alkaline KMnO4 forms a vicinal diol and loses its purple colour. Colour loss is a screening observation.'],
    ['Ozonolysis shortcut', 'Split C=C and put C=O at each end after reductive workup. An alkene carbon that carried H gives an aldehyde fragment.'],
    ['Polymerisation', 'An alkene can add repeatedly to make a chain. Ethene gives polyethene and propene gives polypropene.']
  ], 'alkene'),
  hydrocarbons(21, '§9.4.1–9.4.3', 'Preparation', 'Alkynes, acetylene and double elimination', [
    ['Structure', 'The two triple-bond carbons are sp hybridised and linear.'],
    ['Calcium carbide', 'Adding water to calcium carbide forms ethyne.'],
    ['Double elimination', 'Remove HX from a vicinal dihalide, then remove another HX from the resulting vinylic halide with a stronger base.']
  ], 'ethyne'),
  hydrocarbons(22, '§9.4.4', 'Selectivity', 'Terminal alkyne acidity and additions', [
    ['Terminal C–H', 'A terminal alkynyl hydrogen can be removed by a sufficiently strong base. Internal alkynes lack that hydrogen.'],
    ['Additions', 'Alkynes can add two equivalents of H2, X2 or HX. Two equivalents of HX usually give a geminal dihalide under the stated ionic conditions.'],
    ['Hydration', 'HgSO4 in dilute H2SO4 at 333 K gives an enol that rearranges to a carbonyl compound. Ethyne gives ethanal, while propyne gives propanone.']
  ], 'ethyne'),
  hydrocarbons(24, '§9.4.4; Problem 9.14', 'Worked route', 'From an aliphatic compound to benzene', [
    ['Linear polymerisation', 'Ethyne can form polyacetylene with repeating –CH=CH– units.'],
    ['Cyclic trimerisation', 'Three ethyne molecules form one benzene ring on heating in a red-hot iron tube.'],
    ['Ethanoic acid → benzene', 'Follow the textbook via the sodium salt, methane, chloromethane, ethane, chloroethane, ethene, 1,2-dibromoethane, bromoethene and ethyne.',
      [394, 395, 350, 412, 413, 414, 415, 416, 417, 393]]
  ], 'ethyne'),
  hydrocarbons(25, '§9.5.1–9.5.3', 'Structure', 'Benzene and the aromaticity checklist', [
    ['Benzene', 'Its six C–C bonds are equivalent. Kekulé drawings represent contributors to one delocalised π system.'],
    ['Hückel checklist', 'Look for a planar, cyclic, continuously conjugated system with 4n + 2 π electrons. Benzene has six.'],
    ['Substitution', 'An electrophilic substitution restores aromaticity at the end. Addition under stronger conditions can remove aromaticity.']
  ], 'benzene'),
  hydrocarbons(27, '§9.5.4', 'Preparation', 'Three ways to make benzene', [
    ['From ethyne', 'Cyclotrimerise three molecules to give the six-carbon ring.'],
    ['From sodium benzoate', 'Heat with soda lime to replace –COONa by H.'],
    ['From phenol', 'Heat with zinc dust to replace –OH by H.']
  ], 'benzene'),
  hydrocarbons(28, '§9.5.5', 'Mechanism', 'Electrophilic substitution in benzene', [
    ['Make the electrophile', 'Use the appropriate reagent system for nitration, halogenation, sulphonation or Friedel–Crafts alkylation or acylation.'],
    ['Form the σ complex', 'The ring π electrons bond to the electrophile. Aromaticity is temporarily lost.'],
    ['Restore aromaticity', 'Loss of H⁺ from the substituted carbon restores the aromatic π system.']
  ], 'benzene'),
  hydrocarbons(30, '§9.5.6', 'Selectivity', 'Ortho, para and meta directors', [
    ['Ortho/para', 'Electron-donating groups such as alkyl, –OH and –OR favour substitution next to or opposite the existing group.'],
    ['Meta', 'Groups such as –NO2, –CHO, –COOH and –CN favour meta substitution.'],
    ['Halogen exception', 'Halogens deactivate the ring overall and still direct incoming groups to ortho and para positions.']
  ], 'benzene'),
  hydrocarbons(30, '§9.5.5; §9.6', 'Special cases', 'Benzene addition and combustion', [
    ['Hydrogenation', 'Benzene gives cyclohexane under catalytic hydrogenation conditions.'],
    ['Light versus Lewis acid', 'Chlorine with light adds across the ring to give hexachlorocyclohexane. Chlorine with a Lewis acid gives ring substitution.'],
    ['Combustion and toxicity', 'Benzene can burn with a smoky flame. The chapter also discusses carcinogenic polynuclear aromatic hydrocarbons.']
  ], 'benzene')
];
