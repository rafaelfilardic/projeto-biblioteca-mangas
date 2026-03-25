package com.biblioteca.mangas_api.service;

import com.biblioteca.mangas_api.model.Manga;
import com.biblioteca.mangas_api.repository.MangaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MangaService {
    @Autowired
    private MangaRepository repository;

    public List<Manga> listarTodos() {
        return repository.findAll();
    }

    public Manga salvar(Manga manga) {
        if(manga.getNota() != null && manga.getNota() > 10) {
            manga.setNota(10.0);
        }
        return repository.save(manga);
    }

    public void deletar(Long id) {
        repository.deleteById(id);
    }

    public Manga atualizar(Long id, Manga mangaAtualizado) {
        return repository.findById(id).map(manga -> {
            manga.setTitulo(mangaAtualizado.getTitulo());
            manga.setAutor(mangaAtualizado.getAutor());
            Double notaFinal = mangaAtualizado.getNota();
            if (notaFinal != null) {
                if (notaFinal > 10) notaFinal = 10.0;
                if (notaFinal < 0) notaFinal = 0.0;
                manga.setNota(notaFinal);
            }
            manga.setStatus(mangaAtualizado.getStatus());
            return repository.save(manga);
        }).orElseThrow(() -> new RuntimeException("Mangá não encontrado."));
    }
}
