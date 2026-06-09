import {
  Box,
  Card,
  CardContent,
  Grid,
  LinearProgress,
  Typography,
} from "@mui/material";

import Navbar from "../components/Navbar";

function Budget() {
  return (
    <Box>
      <Navbar />

      <Box sx={{ padding: 4 }}>
        <Typography variant="h4" gutterBottom>
          Budget Tracking
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6">
                  Planned Budget
                </Typography>

                <Typography variant="h4">
                  $100,000
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6">
                  Actual Spend
                </Typography>

                <Typography variant="h4">
                  $74,000
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6">
                  Remaining Budget
                </Typography>

                <Typography variant="h4">
                  $26,000
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Card sx={{ mt: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Budget Utilization
            </Typography>

            <Typography variant="body1" gutterBottom>
              74%
            </Typography>

            <LinearProgress
              variant="determinate"
              value={74}
            />
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}

export default Budget;
