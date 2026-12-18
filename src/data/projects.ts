import { Project } from "@/types/project"

export const projects: Project[] = [
  {
    id: 1,
    title: 'Редизайн личного кабинета',
    description: 'Обновление интерфейса личного кабинета: новая навигация, адаптивная вёрстка и улучшенная доступность.',
    status: 'in-progress',
    tasks: [
      { id: 101, title: 'Провести аудит текущего интерфейса' },
      { id: 102, title: 'Подготовить UI-кит и макеты' },
      { id: 103, title: 'Сверстать адаптивные экраны' },
      { id: 104, title: 'Провести UX-тестирование' },
    ],
    users: [
      { id: 1, name: 'Анна Смирнова', avatarUrl: 'https://i.pravatar.cc/150?img=1' },
      { id: 2, name: 'Иван Петров', avatarUrl: 'https://i.pravatar.cc/150?img=2' },
    ],
    start: new Date('2026-01-12'),
    end: new Date('2026-03-20'),
  },
  {
    id: 2,
    title: 'Мобильное приложение доставки',
    description: 'Разработка MVP мобильного приложения для заказа доставки еды с оплатой и отслеживанием курьера.',
    status: 'planning',
    tasks: [
      { id: 201, title: 'Согласовать MVP-функциональность' },
      { id: 202, title: 'Спроектировать API' },
      { id: 203, title: 'Разработать экраны каталога и корзины' },
      { id: 204, title: 'Интегрировать платежный сервис' },
      { id: 205, title: 'Провести бета-тестирование' },
    ],
    users: [
      { id: 3, name: 'Мария Козлова', avatarUrl: 'https://i.pravatar.cc/150?img=5' },
      { id: 4, name: 'Дмитрий Волков', avatarUrl: 'https://i.pravatar.cc/150?img=8' },
      { id: 5, name: 'Елена Соколова', avatarUrl: 'https://i.pravatar.cc/150?img=9' },
    ],
    start: new Date('2026-02-01'),
    end: new Date('2026-06-15'),
  },
  {
    id: 3,
    title: 'Внутренняя CRM-система',
    description: 'Создание CRM для отдела продаж: учет клиентов, сделок, задач и аналитика по воронке.',
    status: 'on-hold',
    tasks: [
      { id: 301, title: 'Собрать требования у отдела продаж' },
      { id: 302, title: 'Смоделировать структуру данных' },
      { id: 303, title: 'Реализовать модуль клиентов' },
      { id: 304, title: 'Добавить отчеты и дашборды' },
    ],
    users: [
      { id: 6, name: 'Алексей Морозов', avatarUrl: 'https://i.pravatar.cc/150?img=11' },
      { id: 7, name: 'Ольга Кузнецова', avatarUrl: 'https://i.pravatar.cc/150?img=12' },
    ],
    start: new Date('2026-04-05'),
    end: new Date('2026-09-30'),
  },
  {
    id: 4,
    title: 'Платформа онлайн-курсов',
    description: 'Запуск платформы для размещения видеокурсов, тестирования знаний и выдачи сертификатов.',
    status: 'completed',
    tasks: [
      { id: 401, title: 'Разработать архитектуру платформы' },
      { id: 402, title: 'Реализовать загрузку и просмотр видео' },
      { id: 403, title: 'Сделать систему тестов' },
      { id: 404, title: 'Автоматизировать выдачу сертификатов' },
    ],
    users: [
      { id: 8, name: 'Сергей Лебедев', avatarUrl: 'https://i.pravatar.cc/150?img=14' },
      { id: 9, name: 'Татьяна Новикова', avatarUrl: 'https://i.pravatar.cc/150?img=15' },
    ],
    start: new Date('2026-05-11'),
    end: new Date('2026-11-01'),
  },
]