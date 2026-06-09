import {
  Box,
  Card,
  CardContent,
  Chip,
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

const resources = [
  {
    id: 1,
    name: "Joshua Diaz",
    role: "Frontend Developer",
    department: "Engineering",
    allocation: 90,
    status: "NORMAL",
  },
  {
    id: 2,
    name: "Sarah Lee",
    role: "Project Manager",
    department: "Marketing",
    allocation: 110,
    status: "OVERALLOCATED",
  },
  {
    id: 3,
    name: "Michael Chen",
    role: "Backend Developer",
    department: "IT",
    allocation: 75,
    status: "NORMAL",
  },
];

function Resources() {
  return (
    <Box>
      <Navbar />

      <Box sx={{ padding: 4 }}>
        <Typography variant="h4" gutterBottom>
          Resources
        </Typography>

        <Card>
          <CardContent>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Team Member</TableCell>
                    <TableCell>Role</TableCell>
                    <TableCell>Department</TableCell>
                    <TableCell>Allocation</TableCell>
                    <TableCell>Status</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {resources.map((resource) => (
                    <TableRow key={resource.id}>
                      <TableCell>{resource.name}</TableCell>
                      <TableCell>{resource.role}</TableCell>
                      <TableCell>{resource.department}</TableCell>
                      <TableCell>{resource.allocation}%</TableCell>
                      <TableCell>
                        <Chip label={resource.status} />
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

export default Resources;
