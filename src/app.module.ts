import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PonenteService } from './Ponente/ponente.service';
import { EventoService } from './Evento/evento.service';
import { AuditorioService } from './Auditorio/auditorio.service';
import { AsistenteService } from './Asistente/asistente.service';
import { EventoController } from './Evento/evento.controller';
import { AuditorioController } from './Auditorio/auditorio.controller';

@Module({
  imports: [],
  controllers: [AppController, EventoController, AuditorioController],
  providers: [AppService, PonenteService, AuditorioService, EventoService, AsistenteService],
})
export class AppModule {}
