
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreatePonenteDto } from './dto/create-ponente.dto';

@Injectable()
export class PonenteService {
  private ponentes: any[] = [];

  private generateId() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;}
  createPonente(dto: CreatePonenteDto) {
    const { email, tipoPonente } = dto;

    if (!email) throw new BadRequestException('Email es requerido');

    const tipo = (tipoPonente || '').toString();


    if (tipo.toLowerCase() === 'interno') {
      if (!email.endsWith('.edu')) {
        throw new BadRequestException('Ponente interno debe tener email terminando en .edu');
      }
    } else if (tipo.toLowerCase() === 'invitado') {
   
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new BadRequestException('Email no válido');
      }
    }

    const exists = this.ponentes.find((p) => p.cedula === dto.cedula || p.email === dto.email);
    if (exists) throw new BadRequestException('Ya existe un ponente con esa cédula o email');

    const created = { id: this.generateId(), ...dto };
    this.ponentes.push(created);
    return created;
}

  findPonenteById(id: string) {
    const p = this.ponentes.find((x) => x.id === id);
    if (!p) throw new NotFoundException('Ponente no encontrado');
    return p;
  }

  eliminarPonente(id: string) {
    const ponente = this.ponentes.find((p) => p.id === id);
    if (!ponente) throw new NotFoundException('Ponente no encontrado');

    const eventoSvc = (globalThis as any).EventoServiceInstance;
    if (eventoSvc) {
      const eventos = eventoSvc.findEventosByPonenteId(id);
      if (eventos && eventos.length > 0) {
        throw new BadRequestException('No se puede eliminar ponente con eventos asociados');
      }
    }
    this.ponentes = this.ponentes.filter((p) => p.id !== id);
    return { deleted: true };
  }

  listAll() {
    return this.ponentes;
  }
}
