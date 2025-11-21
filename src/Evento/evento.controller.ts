import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { EventoService } from './evento.service';
import { CreateEventoDto } from './dto/create-evento.dto';
import { ApiResponse } from '@nestjs/swagger';
import { Evento } from './entities/evento.entity';

@Controller('eventos')
export class EventoController {
  constructor(private readonly eventoService: EventoService) {}
  @ApiResponse({status: 201, description: 'Evento was created', type: Evento})
  @ApiResponse({status: 400, description: 'Bad Request'})
  @ApiResponse({status: 500, description: 'Internal Server Error'})


  @Post()
  create(@Body() dto: CreateEventoDto) {
    return this.eventoService.crearEvento(dto);
  }

  @Post(':id/aprobar')
  aprobar(@Param('id') id: string) {
    return this.eventoService.aprobarEvento(id);
  }

  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.eventoService.eliminarEvento(id);
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.eventoService.findEvento(id);
  }
}
