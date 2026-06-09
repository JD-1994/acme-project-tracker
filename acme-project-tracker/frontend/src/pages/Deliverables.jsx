import {
  Box,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import Navbar from "../components/Navbar";

const deliverables = [
  {
    id: 1,
    title: "Requirements Document",
    project: "Website Redesign",
    owner: "Sarah Lee",
    status: "COMPLETED",
    dueDate: "2026-06-20",
    progress: 100,
  },
  {
    id: 2,
    title: "UI Prototype",
    project: "Website Redesign",
    owner: "Joshua Diaz",
    status: "IN_PROGRESS",
    dueDate: "2026-07-01",
    progress: 60,
  },
  {
    id: 3,
    title: "API Integration",
    project: "Mobile App Launch",
    owner: "Michael Chen",
    status: "BLOCKED",
    dueDate: "2026-06-28",
    progress: 35,
  },
];

function Deliverables() {
  return (
    <Box>
      <Navbar />

      <Box sx={{ padding: 4 }}>
        <Typography variant="h4" gutterBottom>
          Deliverables
        </Typography>

        <Card>
          <CardContent>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Deliverable</TableCell>
                    <TableCell>Project</TableCell>
                    <TableCell>Owner</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Due Date</TableCell>
                    <TableCell>Progress</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {deliverables.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.title}</TableCell>
                      <TableCell>{item.project}</TableCell>
                      <TableCell>{item.owner}</TableCell>
                      <TableCell>
                        <Chip label={item.status} />
                      </TableCell>
                      <TableCell>{item.dueDate}</TableCell>
                      <TableCell>
                        <Typography variant="body2">{item.progress}%</Typography>
                        <LinearProgress
                          variant="determinate"
                          value={item.progress}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}

export default Deliverables;
