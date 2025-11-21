import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Evento } from '../../Evento/entities/evento.entity';

@Entity('asistentes')
export class Asistente {
  @ApiProperty({ example: '26b071e4-75f9-4897-bec8-0591804360200' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'text' })
  nombre: string;

  @ApiProperty()
  @Column({ type: 'text', nullable: true })
  correo?: string;

  @ManyToOne(() => Evento,
   (evento) => evento.asistentes,
{ nullable: false, onDelete: 'CASCADE' })

  evento: Evento;
}
