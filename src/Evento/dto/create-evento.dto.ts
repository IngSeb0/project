import { ApiProperty } from "@nestjs/swagger";

export class CreateEventoDto {
  titulo: string;
  descripcion?: string;
  duracion: number;
  ponenteId: string;
  auditorioId?: string;
}
