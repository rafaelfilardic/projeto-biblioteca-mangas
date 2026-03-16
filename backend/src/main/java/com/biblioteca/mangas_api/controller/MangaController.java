package com.biblioteca.mangas_api.controller;

import com.biblioteca.mangas_api.model.Manga;
import com.biblioteca.mangas_api.service.MangaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/mangas")
@CrossOrigin(origins = "http://localhost:5173") // Permite a integração do React
public class MangaController {
    @Autowired
    private MangaService service;

    @GetMapping
    public List<Manga> listarTodos() {
        return service.listarTodos();
    }

    @PostMapping
    public Manga cadastrar(@RequestBody Manga manga) {
        return service.salvar(manga);
    }

    @DeleteMapping("/{id}")
    public void deletar(@PathVariable Long id) {
        service.deletar(id);
    }

    @PutMapping("/{id}")
    public Manga atualizar(@PathVariable Long id, @RequestBody Manga manga) {
        return service.atualizar(id, manga);
    }
}
