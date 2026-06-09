import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <Box>
      <Navbar />

      <Box sx={{ padding: 4 }}>
        <Typography variant="h4" gutterBottom>
          Dashboard
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">
                  Active Projects
                </Typography>
                <Typography variant="h3">
                  12
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">
                  At Risk
                </Typography>
                <Typography variant="h3">
                  3
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">
                  Deliverables
                </Typography>
                <Typography variant="h3">
                  28
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">
                  Budget Used
                </Typography>
                <Typography variant="h3">
                  74%
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default Dashboard;
