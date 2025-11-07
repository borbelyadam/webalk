import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
});

export const getHotels = () => api.get("/hotels");
export const getHotel = (id) => api.get(`/hotels/${id}`);
export const createHotel = (data) => api.post("/hotels", data);
export const updateHotel = (id, data) => api.put(`/hotels/${id}`, data);
export const deleteHotel = (id) => api.delete(`/hotels/${id}`);

export const getRooms = () => api.get("/rooms");
export const getRoom = (id) => api.get(`/rooms/${id}`);
export const createRoom = (data) => api.post("/rooms", data);
export const updateRoom = (id, data) => api.put(`/rooms/${id}`, data);
export const deleteRoom = (id) => api.delete(`/rooms/${id}`);

export const getBookings = () => api.get("/bookings");
export const getBooking = (id) => api.get(`/bookings/${id}`);
export const createBooking = (data) => api.post("/bookings", data);
export const updateBooking = (id, data) => api.put(`/bookings/${id}`, data);
export const deleteBooking = (id) => api.delete(`/bookings/${id}`);
