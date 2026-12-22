import { Module } from '@nestjs/common';
import { AzureADStrategy } from './authentication/strategies/azuread.strategy.js';
import { ConfigModule } from '@nestjs/config';
import { HealthModule } from './health/health.module.js';
import { GreetingsModule } from './greetings/greetings.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    GreetingsModule,
    HealthModule,
  ],
  controllers: [],
  providers: [AzureADStrategy],
})
export class AppModule {}
