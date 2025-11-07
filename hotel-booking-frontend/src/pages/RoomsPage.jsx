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
import { Edit, Delete, Add, AttachMoney, Room } from "@mui/icons-material";
import {
  getRooms,
  createRoom,
  updateRoom,
  deleteRoom,
  getHotels,
} from "../services/api.js";

export default function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [form, setForm] = useState({
    roomNumber: "",
    roomType: "",
    price: "",
    hotelId: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [roomToDelete, setRoomToDelete] = useState(null);

  useEffect(() => {
    fetchRooms();
    fetchHotelsList();
  }, []);

  const fetchRooms = async () => {
    try {
      const res = await getRooms();
      setRooms(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchHotelsList = async () => {
    try {
      const res = await getHotels();
      setHotels(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      roomNumber: form.roomNumber,
      roomType: form.roomType,
      price: parseFloat(form.price),
      hotel: { id: form.hotelId },
    };
    try {
      if (editingId) {
        await updateRoom(editingId, payload);
      } else {
        await createRoom(payload);
      }
      setForm({ roomNumber: "", roomType: "", price: "", hotelId: "" });
      setEditingId(null);
      fetchRooms();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (room) => {
    setForm({
      roomNumber: room.roomNumber,
      roomType: room.roomType,
      price: room.price,
      hotelId: room.hotel?.id ?? "",
    });
    setEditingId(room.id);
  };

  const handleDeleteClick = (room) => {
    setRoomToDelete(room);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteRoom(roomToDelete.id);
      fetchRooms();
      setDeleteDialogOpen(false);
      setRoomToDelete(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCancel = () => {
    setForm({ roomNumber: "", roomType: "", price: "", hotelId: "" });
    setEditingId(null);
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
        Room Management
      </Typography>

      <Card elevation={3} sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            {editingId ? "Edit Room" : "Add New Room"}
          </Typography>
          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={3}>
                <TextField
                  fullWidth
                  label="Room Number"
                  value={form.roomNumber}
                  onChange={(e) =>
                    setForm({ ...form, roomNumber: e.target.value })
                  }
                  required
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField
                  fullWidth
                  label="Room Type"
                  value={form.roomType}
                  onChange={(e) =>
                    setForm({ ...form, roomType: e.target.value })
                  }
                  required
                  variant="outlined"
                  placeholder="e.g. Single, Double"
                />
              </Grid>
              <Grid item xs={12} sm={2}>
                <TextField
                  fullWidth
                  label="Price"
                  type="number"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  required
                  variant="outlined"
                  inputProps={{ step: "0.01" }}
                />
              </Grid>
              <Grid item xs={12} sm={2}>
                <TextField
                  fullWidth
                  select
                  label="Hotel"
                  value={form.hotelId}
                  onChange={(e) =>
                    setForm({ ...form, hotelId: e.target.value })
                  }
                  required
                  variant="outlined"
                >
                  <MenuItem value="">
                    <em>Select Hotel</em>
                  </MenuItem>
                  {hotels.map((hotel) => (
                    <MenuItem key={hotel.id} value={hotel.id}>
                      {hotel.name}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={2}>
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
                Room Number
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600 }}>
                Type
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600 }}>
                Price
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600 }}>
                Hotel
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600 }} align="right">
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rooms.map((room) => (
              <TableRow
                key={room.id}
                sx={{ "&:hover": { bgcolor: "action.hover" } }}
              >
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Room fontSize="small" color="action" />
                    {room.roomNumber}
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip
                    label={room.roomType}
                    size="small"
                    color="primary"
                    variant="outlined"
                  />
                </TableCell>
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <AttachMoney fontSize="small" />
                    {room.price}
                  </Box>
                </TableCell>
                <TableCell>{room.hotel ? room.hotel.name : ""}</TableCell>
                <TableCell align="right">
                  <IconButton
                    color="primary"
                    onClick={() => handleEdit(room)}
                    size="small"
                  >
                    <Edit />
                  </IconButton>
                  <IconButton
                    color="error"
                    onClick={() => handleDeleteClick(room)}
                    size="small"
                  >
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {rooms.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={5}
                  align="center"
                  sx={{ py: 4, color: "text.secondary" }}
                >
                  No rooms found. Create your first room above!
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
          Are you sure you want to delete room{" "}
          <strong>{roomToDelete?.roomNumber}</strong>?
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
