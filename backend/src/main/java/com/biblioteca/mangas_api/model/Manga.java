package com.biblioteca.mangas_api.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "tb_mangas")
@Data
public class Manga {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false) // Título não pode ser nulo
    private String titulo;

    private String autor;

    private Integer nota;

    private String status;

    private String imageUrl;

    @Column(columnDefinition = "TEXT")
    private String sinopse;
}
