import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Evento } from '../../Evento/entities/evento.entity';

@Entity('auditorios')
export class Auditorio {
  @ApiProperty({ example: '26b071e4-75f9-4897-bec8-0591804360e9' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ type: 'text' })
  nombre: string;

  @ApiProperty()
  @Column({ type: 'int', 
    nullable: true })
  capacidad?: number;

  @ApiProperty()
  @OneToMany(() => Evento,
   (evento) => evento.auditorio)
  eventos?: Evento[];
}
