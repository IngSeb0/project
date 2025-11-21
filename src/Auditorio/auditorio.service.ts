import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateAuditorioDto } from './dto/create-auditorio.dto';

@Injectable()
export class AuditorioService {
  private auditorios: any[] = [];

  private generateId() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  }

  createAuditorio(dto: CreateAuditorioDto) {
    if (dto.capacidad != null && dto.capacidad <= 0) {
      throw new BadRequestException('La capacidad debe ser mayor a cero');
    }
    const created = { id: this.generateId(), ...dto };
    this.auditorios.push(created);
    return created;
  }

  findAuditorioById(id: string) {
    const a = this.auditorios.find((x) => x.id === id);
    if (!a) throw new NotFoundException('Auditorio no encontrado');
    return a;
  }

  listAll() {
    return this.auditorios;
  }
}
