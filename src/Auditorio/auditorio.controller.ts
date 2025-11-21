import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AuditorioService } from './auditorio.service';
import { CreateAuditorioDto } from './dto/create-auditorio.dto';
import { ApiResponse } from '@nestjs/swagger';
import { Auditorio } from './entities/auditorio.entity';

@Controller('auditorios')
export class AuditorioController {
  constructor(private readonly auditorioService: AuditorioService) {}

    @ApiResponse({status: 201, description: 'Auditorio was created', type: Auditorio})
    @ApiResponse({status: 400, description: 'Bad Request'})
    @ApiResponse({status: 500, description: 'Internal Server Error'})

  @Post()
  create(@Body() dto: CreateAuditorioDto) {
    return this.auditorioService.createAuditorio(dto);
  }




  @Get(':id')
  findById(@Param('id') id: string) {
    return this.auditorioService.findAuditorioById(id);
  }
}
