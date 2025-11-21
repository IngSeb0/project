import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Ponente } from '../../Ponente/entities/ponente.entity';
import { Asistente } from '../../Asistente/entities/asistente.entity';
import { Auditorio } from '../../Auditorio/entities/auditorio.entity';

@Entity('eventos')
export class Evento {
  @ApiProperty({ example: '26b071e4-75f9-4897-bec8-0591804360e9' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'text' })
  titulo: string;

  @ApiProperty()
  @Column({ type: 'text', nullable: true })
  descripcion: string;
  @ApiProperty()
  @ManyToOne(() => Ponente, (ponente) => ponente.eventos, { nullable: false, onDelete: 'CASCADE' })
  ponente: Ponente;
  @ApiProperty()
  @ManyToOne(() => Auditorio, (auditorio) => auditorio.eventos, { nullable: false })
  auditorio: Auditorio;
  @ApiProperty()
  @OneToMany(() => Asistente, (asistente) => asistente.evento, { cascade: true })
  asistentes?: Asistente[];
}
