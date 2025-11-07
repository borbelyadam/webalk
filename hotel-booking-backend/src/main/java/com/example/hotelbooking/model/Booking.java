package com.example.hotelbooking.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Entity
@Table(name = "bookings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "room_id")
    @JsonBackReference
    private Room room;

    @NotBlank
    @Column(name = "customer_name")
    private String customerName;

    @NotNull
    @FutureOrPresent
    @Column(name = "check_in_date")
    private LocalDate checkInDate;

    @NotNull
    @FutureOrPresent
    @Column(name = "check_out_date")
    private LocalDate checkOutDate;

    @NotBlank
    private String status;
}