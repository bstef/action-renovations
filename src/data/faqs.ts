import { companyInfo } from './services';

export interface Faq {
  question: string;
  answer: string;
}

/**
 * Common questions on each service page, by service slug.
 * Permit answers follow New Jersey's Uniform Construction Code: N.J.A.C. 5:23-2.7 (ordinary maintenance, no permit)
 * and 5:23-2.17A (minor work, permit required). Deck repairs are 5:23-2.7(c)1xiii. Read 2026-12-31; check them again before changing those answers.
 */
export const faqs: Record<string, Faq[]> = {
  'kitchen-overhauls': [
    {
      question: 'How much does a kitchen remodel cost?',
      answer:
        'It depends mostly on the size of the kitchen, the cabinets and countertops you choose, and whether the layout changes. Keeping the sink, stove and walls where they are usually costs less than moving them. We confirm the scope at a site visit and put the price in a written agreement.',
    },
    {
      question: 'Do I need a permit to remodel my kitchen in New Jersey?',
      answer:
        'Often, yes. New cabinets or flooring alone generally do not need one. Moving water, drain or gas pipes, adding wiring, or changing a load-bearing wall does.',
    },
    {
      question: 'How long does a kitchen remodel take?',
      answer:
        'The biggest factors are how long your cabinets and countertops take to arrive, whether the layout changes, and any town inspections. Choosing your materials early helps keep the project moving.',
    },
    {
      question: 'Who does the plumbing and electrical work?',
      answer: 'Licensed New Jersey plumbing and electrical subcontractors do that part of the project.',
    },
  ],
  'bathroom-makeovers': [
    {
      question: 'How much does a bathroom remodel cost?',
      answer:
        'The main factors are the size of the room, the tile and fixtures you choose, and whether the shower, toilet or sink moves. Keeping them in place usually costs less. We confirm the scope at a site visit and put the price in a written agreement.',
    },
    {
      question: 'Do I need a permit to remodel my bathroom in New Jersey?',
      answer:
        'It depends on the work. Replacing a faucet, or swapping a fixture for a similar one without changing the pipes, generally does not need a permit. Moving pipes or adding wiring does.',
    },
    {
      question: 'Can you change the layout of my bathroom?',
      answer:
        'Yes. We redesign full bathroom layouts, including fixtures, tile, vanities and storage. Moving a shower or toilet means moving its pipes, which adds time and cost, so we look at that with you before you decide.',
    },
    {
      question: 'Who does the plumbing and electrical work?',
      answer: 'Licensed New Jersey plumbing and electrical subcontractors do that part of the project.',
    },
  ],
  'tile-flooring': [
    {
      question: 'What is the difference between porcelain and ceramic tile?',
      answer:
        'Porcelain is denser and absorbs less water, so it suits entryways, bathrooms and busy floors. Ceramic is usually easier to cut and often costs less, and it works well on walls and in lighter-use rooms.',
    },
    {
      question: 'How much does it cost to install a tile floor?',
      answer:
        'The price depends on the size of the room, the tile, the pattern, and the condition of the floor underneath. Large, small or patterned tiles can take more labor. We confirm the details at a site visit before giving you a price.',
    },
    {
      question: 'Can new tile go over my existing floor?',
      answer:
        'Sometimes. The existing floor has to be solid, level and well attached, and the added height has to work with your doors and the rooms next to it. If not, the old floor should come out first.',
    },
    {
      question: 'Do I need a permit for new flooring in New Jersey?',
      answer: 'Generally, no. New Jersey treats replacing or installing flooring as ordinary maintenance.',
    },
  ],
  carpeting: [
    {
      question: 'Which carpet is best for pets, kids or busy rooms?',
      answer:
        'Look for a dense, low pile in a stain-resistant fiber. Nylon holds up well to heavy foot traffic, and polyester resists many stains and feels soft. A thicker, plusher carpet is a better fit for bedrooms.',
    },
    {
      question: 'How much does new carpet cost?',
      answer:
        'The price depends on the size of the rooms, the carpet and padding you choose, and extras such as stairs. We confirm the measurements before giving you a price.',
    },
    {
      question: 'Does the padding matter?',
      answer:
        'Yes. The right padding makes carpet more comfortable and helps it last longer. Thicker is not always better: many carpets have a maximum padding thickness set by the manufacturer.',
    },
    {
      question: 'Do I need a permit for new carpet in New Jersey?',
      answer: 'Generally, no. New Jersey treats replacing or installing flooring as ordinary maintenance.',
    },
  ],
  'painting-and-finishing': [
    {
      question: 'How much does interior painting cost?',
      answer:
        'It depends on the size and number of rooms, the condition of the walls, the height of the ceilings, and whether trim and doors are included. We confirm the scope before giving you a price.',
    },
    {
      question: 'Which paint finish should I choose?',
      answer:
        'Flat and matte finishes hide small flaws and suit ceilings and quiet rooms. Eggshell and satin are easier to wipe clean, so they work well in halls, kitchens and family rooms. Semi-gloss is common on trim and doors.',
    },
    {
      question: 'Can you install sheetrock and trim as well as paint?',
      answer: 'Yes. We install sheetrock and do custom carpentry finishes, so the walls, trim and paint can be one project.',
    },
    {
      question: 'Do I need a permit to paint or replace sheetrock in New Jersey?',
      answer:
        'Painting does not need a permit. In a one- or two-family home, neither does replacing sheetrock on less than 25 percent of the wall area. Larger sheetrock jobs may need one.',
    },
  ],
  'electrical-services': [
    {
      question: 'Who does the electrical work?',
      answer:
        'Licensed New Jersey electrical subcontractors do all the electrical work. Action Renovations LLC is a registered New Jersey home improvement contractor.',
    },
    {
      question: 'Do I need a permit for electrical work in New Jersey?',
      answer:
        'New or replaced wiring needs a permit. Swapping a switch, outlet or light fixture for a similar one generally does not.',
    },
    {
      question: 'How do I know if my house needs rewiring?',
      answer:
        'Common signs are breakers that trip often, lights that flicker, outlets that feel warm, and two-prong outlets in an older home. Any of these is worth having a licensed electrician look at. If you smell burning or see sparks, turn off the power if it is safe to do so and call 911.',
    },
    {
      question: 'Can I add smart lighting or switches without rewiring?',
      answer:
        'Often, yes. Many smart switches need a neutral wire, which some older homes do not have at every switch. Checking that first shows whether any new wiring is needed.',
    },
  ],
  'plumbing-services': [
    {
      question: 'Who does the plumbing work?',
      answer:
        'Licensed New Jersey plumbing subcontractors do all the plumbing work. Action Renovations LLC is a registered New Jersey home improvement contractor.',
    },
    {
      question: 'Do I need a permit to replace a water heater in New Jersey?',
      answer: 'Yes. Replacing a water heater needs a permit and an inspection, even when the new one is the same size.',
    },
    {
      question: 'Do I need a permit to replace a faucet or toilet?',
      answer:
        'Generally, no. New Jersey treats replacing a faucet, or a fixture with a similar one, as ordinary maintenance as long as the pipes stay where they are.',
    },
    {
      question: 'When should I replace my water heater?',
      answer:
        'Many tank water heaters last around 8 to 12 years. Rusty hot water, rumbling noises, water around the tank, or running out of hot water sooner than you used to are signs to have it checked.',
    },
  ],
  'driveways-and-walkways': [
    {
      question: 'Should I choose concrete or pavers?',
      answer:
        'Concrete usually costs less up front and gives a clean, simple look. Pavers offer more colors and patterns, and a damaged paver can be replaced on its own. Both need a well-prepared base to handle New Jersey winters.',
    },
    {
      question: 'How much does a new driveway or patio cost?',
      answer:
        'The price depends on the size, the material, how much digging or grading is needed, and what has to be removed first. We confirm the scope at a site visit before giving you a price.',
    },
    {
      question: 'Do I need a permit for a driveway or patio in New Jersey?',
      answer:
        'Rules for driveways and patios vary by town and can include zoning approval, so check with your town before work begins.',
    },
    {
      question: 'What is the best time of year for this work?',
      answer:
        'Spring through fall is best for most concrete and paver work, because the ground is not frozen. Planning in the winter gives you time for design and any town approvals.',
    },
  ],
  decks: [
    {
      question: 'Should I choose wood or composite decking?',
      answer:
        'Pressure-treated wood usually costs less up front, but it needs regular cleaning and staining or sealing. Composite costs more at the start and needs little more than cleaning. Composite can also get hotter in direct sun, so think about how much shade the deck will have.',
    },
    {
      question: 'How much does a new deck cost?',
      answer:
        'The main factors are the size and height of the deck, the decking material, the stairs and railings, and whether an old deck has to come out first. We confirm the scope at a site visit before giving you a price.',
    },
    {
      question: 'Do I need a permit to build a deck in New Jersey?',
      answer:
        'A new deck needs a construction permit, and your town may also have zoning rules, such as how close it can be to your property line. Replacing worn boards or railings with similar materials in the same place generally does not need a permit, unless the deck helps support a roof or part of the house.',
    },
    {
      question: 'Should I repair or replace my deck?',
      answer:
        'A few worn boards or a loose railing can often be fixed on their own. Soft or rotting posts and beams, a deck that sways, or one pulling away from the house are signs of a bigger problem. Stay off the deck until it has been checked.',
    },
  ],
  roofing: [
    {
      question: 'Should I repair or replace my roof?',
      answer:
        'A repair often makes sense when the damage is in one area and the rest of the roof is in good shape. Replacement is worth considering when shingles are curling, cracking or losing their grit across the roof, or when leaks keep coming back.',
    },
    {
      question: 'How much does a new roof cost?',
      answer:
        'The main factors are the size and slope of the roof, the material, how many old layers have to come off, and whether any of the wood underneath needs replacing. We confirm the scope at a site visit before giving you a price.',
    },
    {
      question: 'Do I need a permit to replace my roof in New Jersey?',
      answer:
        'For a detached one- or two-family home, replacing the roof covering generally does not need a construction permit. Structural work, such as replacing rafters, does. Other types of homes may have different rules.',
    },
    {
      question: 'What should I do after a storm damages my roof?',
      answer:
        `Stay off the roof. Take photos from the ground, move belongings away from any leaks, and call us at ${companyInfo.phone}. If you plan to file a claim, contact your insurance company soon and keep your receipts.`,
    },
  ],
};
