

    import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
    import { ApiProperty } from '@nestjs/swagger';
    import { Evento } from '../../Evento/entities/evento.entity';

    @Entity('ponentes')
    export class Ponente {
      @ApiProperty({
        example: '26b071e4-75f9-4897-bec8-0591804360e9',
        description: 'Ponente id',
        uniqueItems: true,
      })
      @PrimaryGeneratedColumn('uuid')
      id: string;

      @ApiProperty()
      @Column({ type: 'int', unique: true })
      cedula: number;

      @ApiProperty()
      @Column({ type: 'text', nullable: true })
      nombre: string;

      @ApiProperty()
      @Column({ type: 'text' })
      email: string;

      @ApiProperty()
      @Column({ type: 'text', nullable: true })
      tipoPonente: string;

      @ApiProperty()
      @Column({ type: 'int', nullable: true })
      semestre: number;

      @ApiProperty({required: false })
      @OneToMany(() => Evento,
    (evento) => evento.ponente, 
    { cascade: true })
      eventos?: Evento[];
    }
