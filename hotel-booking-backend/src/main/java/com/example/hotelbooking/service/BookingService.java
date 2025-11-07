package com.example.hotelbooking.service;

import com.example.hotelbooking.exception.ResourceNotFoundException;
import com.example.hotelbooking.model.Booking;
import com.example.hotelbooking.model.Room;
import com.example.hotelbooking.repository.BookingRepository;
import com.example.hotelbooking.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingService {
    private final BookingRepository bookingRepository;
    private final RoomRepository roomRepository;

    public List<Booking> findAll() {
        return bookingRepository.findAll();
    }

    public Booking findById(Long id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id " + id));
    }

    public Booking create(Booking booking) {
        if (booking.getRoom() != null && booking.getRoom().getId() != null) {
            Long roomId = booking.getRoom().getId();
            Room room = roomRepository.findById(roomId)
                    .orElseThrow(() -> new ResourceNotFoundException("Room not found with id " + roomId));
            booking.setRoom(room);
        }
        return bookingRepository.save(booking);
    }

    public Booking update(Long id, Booking data) {
        Booking existing = findById(id);
        existing.setCustomerName(data.getCustomerName());
        existing.setCheckInDate(data.getCheckInDate());
        existing.setCheckOutDate(data.getCheckOutDate());
        existing.setStatus(data.getStatus());
        if (data.getRoom() != null && data.getRoom().getId() != null) {
            Long roomId = data.getRoom().getId();
            Room room = roomRepository.findById(roomId)
                    .orElseThrow(() -> new ResourceNotFoundException("Room not found with id " + roomId));
            existing.setRoom(room);
        }
        return bookingRepository.save(existing);
    }

    public void delete(Long id) {
        Booking existing = findById(id);
        bookingRepository.delete(existing);
    }
}