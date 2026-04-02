"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="small"
        sizing="mediumLarge"
        background="circleGradient"
        cardStyle="outline"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Услуги",
          id: "services",
        },
        {
          name: "Готовые решения",
          id: "solutions",
        },
        {
          name: "Процесс",
          id: "process",
        },
        {
          name: "Вопросы",
          id: "faq",
        },
        {
          name: "Связаться",
          id: "contact",
        },
      ]}
      brandName="ХОРС"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "radial-gradient",
      }}
      title="Сделаем бизнес управляемым за счёт автоматизации бизнес‑процессов"
      description="Перестаньте терять заявки и зависеть от человеческого фактора. Внедряем цифровых сотрудников, которые работают 24/7, обеспечивая стабильный рост вашей прибыли."
      buttons={[
        {
          text: "Получить консультацию",
          href: "#contact",
        },
        {
          text: "Проанализировать бизнес",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/future-visions-business-technology-concept_23-2151893449.jpg?_wi=1"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/future-visions-business-technology-concept_23-2151893449.jpg",
          alt: "User 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/future-visions-business-technology-concept_23-2151893449.jpg",
          alt: "User 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/future-visions-business-technology-concept_23-2151893449.jpg",
          alt: "User 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/future-visions-business-technology-concept_23-2151893449.jpg",
          alt: "User 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/future-visions-business-technology-concept_23-2151893449.jpg",
          alt: "User 5",
        },
      ]}
      avatarText="Более 50+ внедренных систем автоматизации"
      marqueeItems={[
        {
          type: "text",
          text: "Увеличение выручки",
        },
        {
          type: "text",
          text: "Экономия времени",
        },
        {
          type: "text",
          text: "Масштабируемость",
        },
        {
          type: "text",
          text: "Стабильность",
        },
        {
          type: "text",
          text: "Минимизация ошибок",
        },
      ]}
    />
  </div>

  <div id="problem-grid" data-section="problem-grid">
      <FeatureCardTwentyOne
      useInvertedBackground={false}
      title="Где бизнес теряет деньги каждый день"
      description="Рутина не просто занимает время — она крадет ваши возможности для роста и выжигает команду."
      accordionItems={[
        {
          id: "1",
          title: "Рутина съедает время",
          content: "Вы и ведущие сотрудники тратите часы на задачи, которые не приносят дохода.",
        },
        {
          id: "2",
          title: "Ручная обработка заявок",
          content: "Заявки теряются, менеджеры забывают перезвонить, клиенты уходят к конкурентам.",
        },
        {
          id: "3",
          title: "Бизнес зависит от сотрудников",
          content: "Болезнь, отпуск или увольнение ключевого человека парализует работу.",
        },
        {
          id: "4",
          title: "Тяжелое масштабирование",
          content: "Чтобы вырасти в 2 раза, вам нужно нанять еще 5 сотрудников, что съедает всю прибыль.",
        },
        {
          id: "5",
          title: "Отсутствие прозрачности",
          content: "Вы не видите реальной картины эффективности сотрудников и каналов продаж.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/stressed-man-looking-mountain-folders-screaming_1187-3114.jpg"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="solutions" data-section="solutions">
      <FeatureCardTwentyOne
      useInvertedBackground={true}
      title="Вместо хаоса — цифровые сотрудники"
      description="Автоматизируйте рутину, чтобы сфокусироваться на развитии бизнеса, а не на тушении пожаров."
      accordionItems={[
        {
          id: "s1",
          title: "Мгновенная реакция",
          content: "Цифровые сотрудники отвечают клиентам за секунды, не заставляя их ждать.",
        },
        {
          id: "s2",
          title: "Никаких потерь",
          content: "Каждая заявка попадает в воронку и сопровождается до сделки.",
        },
        {
          id: "s3",
          title: "Стабильность",
          content: "Цифровая команда работает без выходных, отпусков и не просит прибавки.",
        },
        {
          id: "s4",
          title: "Рост без найма",
          content: "Автоматизация позволяет обрабатывать в 10 раз больше заявок без расширения штата.",
        },
        {
          id: "s5",
          title: "Аналитика в реальном времени",
          content: "Контролируйте все ключевые показатели вашего бизнеса в одном окне.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/group-friends-video-chat-connection-concept_53876-120117.jpg"
      mediaAnimation="slide-up"
      mediaPosition="right"
    />
  </div>

  <div id="process" data-section="process">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "p1",
          value: "1",
          title: "Диагностика",
          items: [
            "Анализируем текущие процессы и находим узкие места.",
          ],
        },
        {
          id: "p2",
          value: "2",
          title: "Проектирование",
          items: [
            "Рисуем логику работы цифровых сотрудников.",
          ],
        },
        {
          id: "p3",
          value: "3",
          title: "Внедрение",
          items: [
            "Настраиваем инструменты без остановки бизнеса.",
          ],
        },
        {
          id: "p4",
          value: "4",
          title: "Тестирование",
          items: [
            "Запускаем в тестовом режиме, проверяем результаты.",
          ],
        },
        {
          id: "p5",
          value: "5",
          title: "Результат",
          items: [
            "Бизнес работает на автомате, прибыль растет.",
          ],
        },
      ]}
      title="Как это работает"
      description="Простой путь к управляемому бизнесу без лишней технической сложности."
    />
  </div>

  <div id="consequences" data-section="consequences">
      <FeatureCardTwentyOne
      useInvertedBackground={true}
      title="Что будет, если оставить всё как есть?"
      description="Бизнес не стоит на месте: либо он растет, либо его съедают конкуренты, которые быстрее внедряют технологии."
      accordionItems={[
        {
          id: "c1",
          title: "Выгорание",
          content: "Владелец всё сильнее погружается в операционку и теряет видение стратегии.",
        },
        {
          id: "c2",
          title: "Упущенная прибыль",
          content: "Клиенты уходят, потому что им долго не отвечают или забывают про них.",
        },
        {
          id: "c3",
          title: "Потолок роста",
          content: "Ваш бизнес ограничен текущим количеством людей, а нанять больше — дорого и сложно.",
        },
        {
          id: "c4",
          title: "Снижение качества",
          content: "При увеличении потока заявок без автоматизации процент ошибок неизбежно растет.",
        },
        {
          id: "c5",
          title: "Устаревание модели",
          content: "Рынок уходит вперед, делая вашу текущую модель работы неконкурентоспособной.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/3d-network-technology-background-with-particle-waves_1048-17881.jpg"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Старт автоматизации"
      title="Готовы избавиться от рутины?"
      description="Запишитесь на бесплатную консультацию. Разберем ваши процессы и расскажем, где именно вы теряете деньги и как это исправить."
      mediaAnimation="slide-up"
      buttonText="Получить консультацию"
      imageSrc="http://img.b2bpic.net/free-photo/future-visions-business-technology-concept_23-2151893449.jpg?_wi=2"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      columns={[
        {
          title: "ХОРС",
          items: [
            {
              label: "О компании",
              href: "#",
            },
            {
              label: "Блог",
              href: "#",
            },
          ],
        },
        {
          title: "Решения",
          items: [
            {
              label: "Автоматизация",
              href: "#",
            },
            {
              label: "Кейсы",
              href: "#",
            },
          ],
        },
        {
          title: "Контакты",
          items: [
            {
              label: "Связаться",
              href: "#contact",
            },
          ],
        },
      ]}
      copyrightText="© 2024 ХОРС. Все права защищены."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
