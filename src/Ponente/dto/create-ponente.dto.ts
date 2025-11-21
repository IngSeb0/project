import { ApiProperty } from "@nestjs/swagger";

export class CreatePonenteDto {
  @ApiProperty()
  
  cedula: number;
  nombre?: string;
  email: string;
  tipoPonente: 'Interno' | 'Invitado' | string;
  semestre?: number;
}
