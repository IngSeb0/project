import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateEventoDto } from './dto/create-evento.dto';
import { PonenteService } from '../Ponente/ponente.service';
import { AuditorioService } from '../Auditorio/auditorio.service';

@Injectable()
export class EventoService {
  private eventos: any[] = [];
  private approved = new Set<string>();

  constructor(
    private readonly ponenteService: PonenteService,
    private readonly auditorioService: AuditorioService,
  ) {
    (globalThis as any).EventoServiceInstance = this;
  }

  private generateId() {
     return Math.random().toString(36).substr(2, 9);
  }
crearEvento(dto: CreateEventoDto) {
    if (!dto.duracion || dto.duracion <= 0) {
      throw new BadRequestException('La duración debe ser positiva');
    }

    const ponente = this.ponenteService.findPonenteById(dto.ponenteId);
    if (!ponente) throw new BadRequestException('Ponente no válido');

    if ((ponente.tipoPonente || '').toString().toLowerCase() === 'invitado') {
      const desc = dto.descripcion || '';
      if (desc.length < 50) {
        throw new BadRequestException('Descripción muy corta');
      }
    }

    if (dto.auditorioId) {
      this.auditorioService.findAuditorioById(dto.auditorioId);
    }

    const creado = { id: this.generateId(), aprobado: false, ...dto };
    this.eventos.push(creado);
    return creado;
  }

  aprobarEvento(id: string) {
    const e = this.findEvento(id);
    if (!e.auditorioId) {
      throw new BadRequestException('No hay un auditorio asgnado');
    }
    e.aprobado = true;
    this.approved.add(id);
    return e;
  }

  eliminarEvento(id: string) {
    const e = this.findEvento(id);
    if (e.aprobado) {
      throw new BadRequestException('No se puede eliminar evento aprobado');
    }
    this.eventos = this.eventos.filter((x) => x.id !== id);
    return { deleted: true };
  }

  findEvento(id: string) {
    const e = this.eventos.find((x) => x.id === id);
    if (!e) throw new NotFoundException('Evento no encontrado');
    return e;
  }

  findEventosByPonenteId(ponenteId: string) {
    return this.eventos.filter((ev) => ev.ponenteId === ponenteId);
  }

  findEventoWithAuditorio(id: string) {
    return this.findEvento(id);
  }
}
