import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateAsistenteDto } from './dto/create-asistente.dto';
import { EventoService } from '../Evento/evento.service';
import { AuditorioService } from '../Auditorio/auditorio.service';

@Injectable()
export class AsistenteService {
  private asistentes: any[] = [];

  constructor(
    private readonly eventoService: EventoService,
    private readonly auditorioService: AuditorioService,
  ) {}

  private generateId() {
    return Math.random().toString(36).substr(2, 9);
  }

  registrarAsistente(eventoId: string, dto: CreateAsistenteDto) {
    const evento = this.eventoService.findEvento(eventoId);
    if (!evento) throw new NotFoundException('Evento no encontrado');
    if (dto.correo) {
      const dup = this.asistentes.find((a) => a.eventoId === eventoId && a.correo === dto.correo);
      if (dup) throw new BadRequestException('Ya existe un asistente con ese email en el evento');
    }    if (evento.auditorioId) {
      const aud = this.auditorioService.findAuditorioById(evento.auditorioId);
      if (aud && aud.capacidad != null) {
        const count = this.asistentes.filter((a) => a.eventoId === eventoId).length;
        if (count >= aud.capacidad) {
          throw new BadRequestException('No puede superarse la capacidad del auditorio');
        }
      }
    }



    const created = { id: this.generateId(), eventoId, ...dto };
    this.asistentes.push(created);
    return created;
  }

  findAsistentesByEvento(eventoId: string) {
    return this.asistentes.filter((a) => a.eventoId === eventoId);
  }
}
