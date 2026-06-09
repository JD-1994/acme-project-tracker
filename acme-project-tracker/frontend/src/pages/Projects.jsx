import {
  Box,
  Button,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Typography,
} from "@mui/material";

import Navbar from "../components/Navbar";

const projects = [
  {
    id: 1,
    name: "Website Redesign",
    department: "Marketing",
    status: "IN_PROGRESS",
    deadline: "2026-07-15",
    budgetUsed: "65%",
  },
  {
    id: 2,
    name: "Mobile App Launch",
    department: "Engineering",
    status: "AT_RISK",
    deadline: "2026-06-30",
    budgetUsed: "82%",
  },
  {
    id: 3,
    name: "Cloud Migration",
    department: "IT",
    status: "PLANNED",
    deadline: "2026-09-01",
    budgetUsed: "20%",
  },
];

function Projects() {
  return (
    <Box>
      <Navbar />

      <Box sx={{ padding: 4 }}>
        <Typography variant="h4" gutterBottom>
          Projects
        </Typography>

        <Button variant="contained" sx={{ mb: 3 }}>
          Add Project
        </Button>

        <Card>
          <CardContent>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Project Name</TableCell>
                    <TableCell>Department</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Deadline</TableCell>
                    <TableCell>Budget Used</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {projects.map((project) => (
                    <TableRow key={project.id}>
                      <TableCell>{project.name}</TableCell>
                      <TableCell>{project.department}</TableCell>
                      <TableCell>
                        <Chip label={project.status} />
                      </TableCell>
                      <TableCell>{project.deadline}</TableCell>
                      <TableCell>{project.budgetUsed}</TableCell>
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

export default Projects;
