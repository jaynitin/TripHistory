# Trip History Dashboard

A React page that displays trip history using mock data, with search, status filtering, and expandable row details. Built with plain Tailwind utility classes and no UI component library.

Filtering works through a single useMemo that checks two conditions together: the search box matches passenger name case-insensitively as you type, and the status dropdown matches the selected value or shows all trips when set to All. Both conditions apply at once, so you can search and filter by status at the same time.

I used expandable rows instead of a modal for trip details. It keeps the user's place in the table, needs only one state variable to track which row is open, and avoids the extra overlay and focus handling a modal would need.