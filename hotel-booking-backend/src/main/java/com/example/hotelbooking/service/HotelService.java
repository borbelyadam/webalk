package com.example.hotelbooking.service;

import com.example.hotelbooking.exception.ResourceNotFoundException;
import com.example.hotelbooking.model.Hotel;
import com.example.hotelbooking.repository.HotelRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class HotelService {
    private final HotelRepository hotelRepository;

    public List<Hotel> findAll() {
        return hotelRepository.findAll();
    }

    public Hotel findById(Long id) {
        return hotelRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Hotel not found with id " + id));
    }

    public Hotel create(Hotel hotel) {
        return hotelRepository.save(hotel);
    }

    public Hotel update(Long id, Hotel data) {
        Hotel existing = findById(id);
        existing.setName(data.getName());
        existing.setAddress(data.getAddress());
        return hotelRepository.save(existing);
    }

    public void delete(Long id) {
        Hotel existing = findById(id);
        hotelRepository.delete(existing);
    }
}