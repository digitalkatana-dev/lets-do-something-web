import { Grid } from '@mui/material';

// One 7-column row per week. Shared by the large month and the sidebar grid.
const MonthGrid = ({ weeks, renderDay }) =>
  weeks.map((week, rowIdx) => (
    <Grid container columns={7} key={week[0]}>
      {week.map((day) => renderDay(day, rowIdx))}
    </Grid>
  ));

export default MonthGrid;
