package com.example.hotelbooking.service;

import com.example.hotelbooking.exception.ResourceNotFoundException;
import com.example.hotelbooking.model.Hotel;
import com.example.hotelbooking.model.Room;
import com.example.hotelbooking.repository.HotelRepository;
import com.example.hotelbooking.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RoomService {
    private final RoomRepository roomRepository;
    private final HotelRepository hotelRepository;

    public List<Room> findAll() {
        return roomRepository.findAll();
    }

    public Room findById(Long id) {
        return roomRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Room not found with id " + id));
    }

    public Room create(Room room) {
        if (room.getHotel() != null && room.getHotel().getId() != null) {
            Long hotelId = room.getHotel().getId();
            Hotel hotel = hotelRepository.findById(hotelId)
                    .orElseThrow(() -> new ResourceNotFoundException("Hotel not found with id " + hotelId));
            room.setHotel(hotel);
        }
        return roomRepository.save(room);
    }

    public Room update(Long id, Room data) {
        Room existing = findById(id);
        existing.setRoomNumber(data.getRoomNumber());
        existing.setRoomType(data.getRoomType());
        existing.setPrice(data.getPrice());
        if (data.getHotel() != null && data.getHotel().getId() != null) {
            Long hotelId = data.getHotel().getId();
            Hotel hotel = hotelRepository.findById(hotelId)
                    .orElseThrow(() -> new ResourceNotFoundException("Hotel not found with id " + hotelId));
            existing.setHotel(hotel);
        }
        return roomRepository.save(existing);
    }

    public void delete(Long id) {
        Room existing = findById(id);
        roomRepository.delete(existing);
    }
}