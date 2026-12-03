import React from "react";

import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";

interface Props {
  children?: React.ReactNode;
}

const CenterrizedHorizontalGrid = ({ children }: Props) => {
  return (
    <Grid
      container
      columns={12}
      sx={{ justifyContent: "center", alignItems: "center" }}
    >
      <Grid
        size={{ xs: 12, sm: 10 }}
        sx={{ display: "grid", gap: 4, py: 2, minWidth: 0 }}
      >
        <Box sx={{ mx: 2, minWidth: 0 }}>{children}</Box>
      </Grid>
    </Grid>
  );
};

export default CenterrizedHorizontalGrid;
