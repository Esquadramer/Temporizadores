'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { PasswordGate } from '../components/PasswordGate/PasswordGate';

type TSpecialDate = {
  id: string;
  title: string;
  date: string;
  description: string;
  icon: string;
  type: 'batismo' | 'battle' | 'familia';
};

type TElapsedTime = {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
};

function calculateElapsedTime(startDate: Date, nowDate: Date): TElapsedTime {
  let years = nowDate.getFullYear() - startDate.getFullYear();
  let months = nowDate.getMonth() - startDate.getMonth();
  let days = nowDate.getDate() - startDate.getDate();
  let hours = nowDate.getHours() - startDate.getHours();
  let minutes = nowDate.getMinutes() - startDate.getMinutes();
  let seconds = nowDate.getSeconds() - startDate.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes -= 1;
  }
  if (minutes < 0) {
    minutes += 60;
    hours -= 1;
  }
  if (hours < 0) {
    hours += 24;
    days -= 1;
  }
  if (days < 0) {
    const previousMonth = new Date(nowDate.getFullYear(), nowDate.getMonth(), 0).getDate();
    days += previousMonth;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const diffMs = nowDate.getTime() - startDate.getTime();
  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  return { years, months, days, hours, minutes, seconds, totalDays };
}

function formatDateBR(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-amber-500/40 bg-black/40 px-3 py-2 min-w-[65px] transition-all hover:border-amber-400 hover:bg-black/60">
      <span className="text-xl font-bold text-amber-200 md:text-2xl">
        {String(value).padStart(2, '0')}
      </span>
      <span className="text-[10px] uppercase tracking-wider text-amber-400/80 md:text-xs">
        {label}
      </span>
    </div>
  );
}

function SpecialDateCard({ item, now }: { item: TSpecialDate; now: Date }) {
  const startDate = useMemo(() => new Date(item.date), [item.date]);
  const elapsed = useMemo(() => calculateElapsedTime(startDate, now), [startDate, now]);

  const typeStyles = {
    batismo: 'border-rose-500/40 shadow-rose-500/20',
    battle: 'border-red-500/40 shadow-red-500/20',
    familia: 'border-emerald-500/40 shadow-emerald-500/20',
  };

  return (
    <div className={cn(
      "rounded-2xl border bg-black/60 p-6 backdrop-blur-md transition-all hover:scale-[1.01] hover:bg-black/70",
      typeStyles[item.type]
    )}>
      {/* Header do card */}
      <div className="flex items-start gap-4 border-b border-amber-500/30 pb-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-amber-400/40 bg-amber-900/30 text-3xl">
          {item.icon}
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-bold text-amber-100 md:text-2xl">
            {item.title}
          </h2>
          <p className="text-sm text-amber-200/80">{item.description}</p>
        </div>
      </div>

      {/* Data e tempo */}
      <div className="mt-4 space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-amber-400/80">📜 Data registrada:</span>
          <span className="font-mono text-amber-200">{formatDateBR(item.date)}</span>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          <TimeUnit value={elapsed.years} label="anos" />
          <TimeUnit value={elapsed.months} label="meses" />
          <TimeUnit value={elapsed.days} label="dias" />
          <TimeUnit value={elapsed.hours} label="horas" />
          <TimeUnit value={elapsed.minutes} label="min" />
          <TimeUnit value={elapsed.seconds} label="seg" />
        </div>

        <div className="rounded-lg border border-amber-500/20 bg-black/30 p-3 text-center">
          <p className="text-sm text-amber-100">
            🏰 <span className="font-bold text-yellow-300">{elapsed.totalDays}</span> dias desde este marco
          </p>
        </div>
      </div>
    </div>
  );
}

export default function SpecialDatesPage() {
  const [now, setNow] = useState(new Date());
  const [selectedType, setSelectedType] = useState<string>('all');
  const [isUnlocked, setIsUnlocked] = useState(false);

  const specialDates: TSpecialDate[] = [
    {
      id: '1',
      title: 'Dedicação ao Batismo',
      date: '2013-08-31T00:00:00',
      description: 'O dia no qual fiz minha dedicação para Jeová',
      icon: '🏊',
      type: 'batismo',
    },
    {
      id: '2',
      title: 'Servo Ministerial',
      date: '2025-01-31T00:00:00',
      description: 'O dia virei servo para fazer mais para Jeová',
      icon: '👨‍⚖️',
      type: 'batismo',
    },
    {
      id: '3',
      title: 'Pai',
      date: '1968-11-29T00:00:00',
      description: 'Data de Nascimento',
      icon: '🙍‍♂️',
      type: 'familia',
    },
    {
      id: '4',
      title: 'Mãe',
      date: '1965-06-25T00:00:00',
      description: 'Data de Nascimento',
      icon: '🙍‍♀️',
      type: 'familia',
    },
    {
      id: '5',
      title: 'Tiago',
      date: '2001-06-09T00:00:00',
      description: 'Data de Nascimento',
      icon: '🙋',
      type: 'familia',
    },
    {
      id: '6',
      title: 'Quezia',
      date: '2003-04-27T00:00:00',
      description: 'Data de Nascimento',
      icon: '🙋‍♀️',
      type: 'familia',
    },
    {
      id: '7',
      title: 'Casamento dos meus Pais',
      date: '1990-03-31T00:00:00',
      description: 'O grande dia em que duas histórias se tornaram uma só.',
      icon: '👑',
      type: 'battle',
    },
  ];

  const filteredDates = selectedType === 'all' 
    ? specialDates 
    : specialDates.filter(d => d.type === selectedType);

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  if (!isUnlocked) {
    return <PasswordGate onUnlock={() => setIsUnlocked(true)} />;
  }

  return (
    <main className="relative min-h-screen">

      {/* Conteúdo principal - CENTRALIZADO */}
      <div className="relative z-10 min-h-screen bg-gradient-to-b from-black/50 to-black/30">
        <div className="container mx-auto max-w-5xl px-4 py-8 md:px-6 md:py-12">
          
          {/* Header Centralizado */}
          <div className="mb-10 text-center md:mb-16">
            <div className="inline-block rounded-full border border-amber-500/40 bg-black/50 px-4 py-1 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.2em] text-amber-400/90">
                ⚔️ Relicário do Tempo ⚔️
              </p>
            </div>
            
            <h1 className="mt-6 text-4xl font-bold text-amber-100 md:text-6xl">
              Datas Especiais
            </h1>
            
            <p className="mx-auto mt-4 max-w-2xl text-amber-200/80">
              Uma página para guardar os marcos importantes da jornada e mostrar,
              em tempo real, quanto tempo já passou desde cada momento especial.
            </p>

            {/* Relógio atual */}
            <div className="mt-6 inline-block rounded-xl border border-amber-500/30 bg-black/40 px-6 py-3 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-wider text-amber-400/80">Agora no Mundo</p>
              <p className="text-2xl font-bold text-yellow-200 md:text-3xl">
                {now.toLocaleTimeString('pt-BR')}
              </p>
              <p className="text-sm text-amber-200/80">{now.toLocaleDateString('pt-BR')}</p>
            </div>
          </div>

          {/* Filtros Centralizados */}
          <div className="mb-8 flex flex-wrap justify-center gap-3">
            {[
              { id: 'all', label: '📜 Todas', icon: '📜' },
              { id: 'familia', label: '👨‍👩‍👧‍👦 Familia', icon: '👨‍👩‍👧‍👦' },
              { id: 'batismo', label: '🙏 Espiritual', icon: '🙏' },
              { id: 'battle', label: '❤️ Jornadas', icon: '❤️' },
            ].map(filter => (
              <button
                key={filter.id}
                onClick={() => setSelectedType(filter.id)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                  selectedType === filter.id
                    ? "border-amber-400 bg-amber-700/50 text-amber-100 shadow-lg"
                    : "border-amber-500/30 bg-black/40 text-amber-300/80 hover:border-amber-400 hover:bg-black/60"
                )}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Cards - Grid organizada */}
          <div className="space-y-6">
            {filteredDates.map((item) => (
              <SpecialDateCard key={item.id} item={item} now={now} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}