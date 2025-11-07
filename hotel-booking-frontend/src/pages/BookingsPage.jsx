import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Card,
  CardContent,
  Grid,
  Stack,
  MenuItem,
  Chip,
} from "@mui/material";
import { Edit, Delete, Add, Person, CalendarToday } from "@mui/icons-material";
import {
  getBookings,
  createBooking,
  updateBooking,
  deleteBooking,
  getRooms,
} from "../services/api.js";

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({
    roomId: "",
    customerName: "",
    checkInDate: "",
    checkOutDate: "",
    status: "CONFIRMED",
  });
  const [editingId, setEditingId] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [bookingToDelete, setBookingToDelete] = useState(null);

  useEffect(() => {
    fetchBookings();
    fetchRoomsList();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await getBookings();
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchRoomsList = async () => {
    try {
      const res = await getRooms();
      setRooms(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      room: { id: form.roomId },
      customerName: form.customerName,
      checkInDate: form.checkInDate,
      checkOutDate: form.checkOutDate,
      status: form.status,
    };
    try {
      if (editingId) {
        await updateBooking(editingId, payload);
      } else {
        await createBooking(payload);
      }
      setForm({
        roomId: "",
        customerName: "",
        checkInDate: "",
        checkOutDate: "",
        status: "CONFIRMED",
      });
      setEditingId(null);
      fetchBookings();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (booking) => {
    setForm({
      roomId: booking.room?.id ?? "",
      customerName: booking.customerName,
      checkInDate: booking.checkInDate,
      checkOutDate: booking.checkOutDate,
      status: booking.status,
    });
    setEditingId(booking.id);
  };

  const handleDeleteClick = (booking) => {
    setBookingToDelete(booking);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteBooking(bookingToDelete.id);
      fetchBookings();
      setDeleteDialogOpen(false);
      setBookingToDelete(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCancel = () => {
    setForm({
      roomId: "",
      customerName: "",
      checkInDate: "",
      checkOutDate: "",
      status: "CONFIRMED",
    });
    setEditingId(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "CONFIRMED":
        return "success";
      case "CANCELLED":
        return "error";
      case "COMPLETED":
        return "info";
      default:
        return "default";
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
        Booking Management
      </Typography>

      <Card elevation={3} sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            {editingId ? "Edit Booking" : "Create New Booking"}
          </Typography>
          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={3}>
                <TextField
                  fullWidth
                  select
                  label="Room"
                  value={form.roomId}
                  onChange={(e) => setForm({ ...form, roomId: e.target.value })}
                  required
                  variant="outlined"
                >
                  <MenuItem value="">
                    <em>Select Room</em>
                  </MenuItem>
                  {rooms.map((room) => (
                    <MenuItem key={room.id} value={room.id}>
                      {room.roomNumber} - {room.hotel ? room.hotel.name : ""}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={2}>
                <TextField
                  fullWidth
                  label="Customer Name"
                  value={form.customerName}
                  onChange={(e) =>
                    setForm({ ...form, customerName: e.target.value })
                  }
                  required
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12} sm={2}>
                <TextField
                  fullWidth
                  label="Check In"
                  type="date"
                  value={form.checkInDate}
                  onChange={(e) =>
                    setForm({ ...form, checkInDate: e.target.value })
                  }
                  required
                  variant="outlined"
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={2}>
                <TextField
                  fullWidth
                  label="Check Out"
                  type="date"
                  value={form.checkOutDate}
                  onChange={(e) =>
                    setForm({ ...form, checkOutDate: e.target.value })
                  }
                  required
                  variant="outlined"
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={1.5}>
                <TextField
                  fullWidth
                  select
                  label="Status"
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  required
                  variant="outlined"
                >
                  <MenuItem value="CONFIRMED">Confirmed</MenuItem>
                  <MenuItem value="CANCELLED">Cancelled</MenuItem>
                  <MenuItem value="COMPLETED">Completed</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={1.5}>
                <Stack direction="row" spacing={1}>
                  <Button
                    fullWidth
                    type="submit"
                    variant="contained"
                    startIcon={editingId ? <Edit /> : <Add />}
                  >
                    {editingId ? "Update" : "Create"}
                  </Button>
                  {editingId && (
                    <Button variant="outlined" onClick={handleCancel}>
                      Cancel
                    </Button>
                  )}
                </Stack>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
      </Card>

      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead sx={{ bgcolor: "primary.main" }}>
            <TableRow>
              <TableCell sx={{ color: "white", fontWeight: 600 }}>
                Room
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600 }}>
                Customer
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600 }}>
                Check In
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600 }}>
                Check Out
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600 }}>
                Status
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600 }} align="right">
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {bookings.map((booking) => (
              <TableRow
                key={booking.id}
                sx={{ "&:hover": { bgcolor: "action.hover" } }}
              >
                <TableCell>
                  {booking.room
                    ? `${booking.room.roomNumber} (${
                        booking.room.hotel ? booking.room.hotel.name : ""
                      })`
                    : ""}
                </TableCell>
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Person fontSize="small" color="action" />
                    {booking.customerName}
                  </Box>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <CalendarToday fontSize="small" color="action" />
                    {booking.checkInDate}
                  </Box>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <CalendarToday fontSize="small" color="action" />
                    {booking.checkOutDate}
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip
                    label={booking.status}
                    color={getStatusColor(booking.status)}
                    size="small"
                  />
                </TableCell>
                <TableCell align="right">
                  <IconButton
                    color="primary"
                    onClick={() => handleEdit(booking)}
                    size="small"
                  >
                    <Edit />
                  </IconButton>
                  <IconButton
                    color="error"
                    onClick={() => handleDeleteClick(booking)}
                    size="small"
                  >
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {bookings.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={6}
                  align="center"
                  sx={{ py: 4, color: "text.secondary" }}
                >
                  No bookings found. Create your first booking above!
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          Are you sure you want to delete the booking for{" "}
          <strong>{bookingToDelete?.customerName}</strong>?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleDeleteConfirm}
            color="error"
            variant="contained"
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
