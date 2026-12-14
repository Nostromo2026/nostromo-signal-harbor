import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowRight,
  FolderOpen,
  Check,
  Layers,
  ShieldCheck,
  Headset,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading, ProjectCTA } from "./shell";
import { SolutionGrid } from "./solutions";
import { Ecosystem } from "./ecosystem";
import { useLanguage } from "./language";
import { text, solutions, industries, manufacturers, localized } from "@/lib/site-data";
import { media } from "@/lib/media";
import { assetUrl } from "@/lib/asset-url";
const logoPointers = import.meta.glob<{ url: string }>("/src/assets/*-logo.svg.asset.json", {
  eager: true,
  import: "default",
});
const logoNames = [
  "nvidia",
  "hpe",
  "dell",
  "lenovo",
  "ibm",
  "cisco",
  "huawei",
  "microsoft",
  "oracle",
  "vmware",
  "fortinet",
  "paloaltonetworks",
  "checkpoint",
];
export function SolutionsPage({ services = false }: { services?: boolean }) {
  const { lang } = useLanguage();
  return (
    <>
      <PageHeading
        eyebrow={services ? "SERVICES & SUPPORT" : "ENTERPRISE SOLUTIONS"}
        title={
          services
            ? text(
                lang,
                "От стратегии до стабильной работы.",
                "From strategy to reliable operations.",
                "Strategiyadan barqaror ishlashgacha.",
              )
            : text(
                lang,
                "Решения для цифрового будущего.",
                "Solutions for your digital future.",
                "Raqamli kelajak uchun yechimlar.",
              )
        }
        description={text(
          lang,
          "Проектируем, внедряем и поддерживаем IT-инфраструктуру под задачи вашего бизнеса. Каждый компонент — часть единой системы.",
          "We design, implement and support IT infrastructure for your business. Every component is part of one system.",
          "Biznesingiz uchun IT infratuzilmani loyihalaymiz, joriy etamiz va qoʻllab-quvvatlaymiz. Har bir qism — yagona tizimning boʻlagi.",
        )}
      />
      <div className="container page-content">
        {services && (
          <div className="process-list service-process">
            {[
              text(lang, "Анализ и консультации", "Analysis & consulting", "Tahlil va maslahat"),
              text(
                lang,
                "Проектирование архитектуры",
                "Architecture design",
                "Arxitektura loyihalash",
              ),
              text(
                lang,
                "Поставка и интеграция",
                "Supply & integration",
                "Yetkazib berish va integratsiya",
              ),
              text(
                lang,
                "Внедрение и сопровождение",
                "Deployment & support",
                "Joriy etish va yordam",
              ),
            ].map((v, i) => (
              <div className="process-item" key={v}>
                <span>0{i + 1}</span>
                <h3>{v}</h3>
              </div>
            ))}
          </div>
        )}
        <SolutionGrid services={services} />
      </div>
      <ProjectCTA />
    </>
  );
}
export function AboutPage() {
  const { lang } = useLanguage();
  const steps = [
    [
      "Анализ потребностей заказчика",
      "Customer needs analysis",
      "Mijoz ehtiyojlarini tahlil qilish",
    ],
    ["Техническое консультирование", "Technical consulting", "Texnik maslahat"],
    ["Проектирование IT-архитектуры", "IT architecture design", "IT arxitekturani loyihalash"],
    [
      "Подбор и поставка оборудования",
      "Equipment selection & supply",
      "Uskunalarni tanlash va yetkazish",
    ],
    [
      "Интеграция программных и аппаратных решений",
      "Software & hardware integration",
      "Dasturiy va apparat integratsiyasi",
    ],
    [
      "Внедрение и настройка инфраструктуры",
      "Infrastructure deployment",
      "Infratuzilmani joriy qilish",
    ],
    ["Поддержка и сопровождение", "Technical support & maintenance", "Texnik yordam va xizmat"],
  ];
  return (
    <>
      <PageHeading
        eyebrow="ABOUT NOSTROMO"
        title={text(
          lang,
          "Технологии, объединяющие инфраструктуру и бизнес.",
          "Technology connecting infrastructure and business.",
          "Infratuzilma va biznesni birlashtiruvchi texnologiyalar.",
        )}
        description={text(
          lang,
          "NOSTROMO — системный интегратор полного цикла. Technology Integration & Digital Infrastructure.",
          "NOSTROMO is a full-cycle system integrator. Technology Integration & Digital Infrastructure.",
          "NOSTROMO — toʻliq siklli tizim integratori. Technology Integration & Digital Infrastructure.",
        )}
      />
      <div className="container page-content">
        <div className="about-layout">
          <img
            src={media.poster}
            alt="Современная серверная инфраструктура"
            className="about-image"
          />
          <div>
            <h2 className="content-title">
              {text(
                lang,
                "Единый партнёр. Целостная инфраструктура.",
                "One partner. Integrated infrastructure.",
                "Yagona hamkor. Yaxlit infratuzilma.",
              )}
            </h2>
            <p className="body-copy">
              {text(
                lang,
                "Мы специализируемся на комплексных IT-решениях: корпоративной инфраструктуре, поставке оборудования, искусственном интеллекте, информационной безопасности и дата-центрах. Работаем с задачами государственного сектора, банков, промышленных предприятий и корпоративных заказчиков.",
                "We specialize in integrated IT solutions: enterprise infrastructure, equipment supply, artificial intelligence, cybersecurity and data centers. We address the needs of government, banks, industry and enterprise customers.",
                "Korporativ infratuzilma, uskunalar yetkazib berish, sunʼiy intellekt, axborot xavfsizligi va maʼlumotlar markazlari uchun kompleks IT yechimlarni taqdim etamiz. Davlat, bank, sanoat va korporativ mijozlar vazifalari bilan ishlaymiz.",
              )}
            </p>
            <p className="body-copy mt-5">
              {text(
                lang,
                "Подбираем решения индивидуально, объединяем программные и аппаратные системы и обеспечиваем долгосрочное сопровождение. Надёжность и технологическая экспертиза — основа нашего подхода.",
                "We tailor solutions, integrate software and hardware, and provide long-term support. Reliability and technical expertise define our approach.",
                "Individual yechimlarni tanlaymiz, dasturiy va apparat tizimlarini birlashtiramiz va uzoq muddatli yordamni taʼminlaymiz. Ishonchlilik va tajriba — yondashuvimiz asosi.",
              )}
            </p>
          </div>
        </div>
        <div className="process-list">
          {steps.map((v, i) => (
            <div className="process-item" key={i}>
              <span>0{i + 1}</span>
              <h3>{localized(v, lang)}</h3>
            </div>
          ))}
        </div>
        <div className="benefits">
          {[
            [Layers, "Комплексный подход", "Integrated approach", "Kompleks yondashuv"],
            [ShieldCheck, "Корпоративная экспертиза", "Enterprise expertise", "Korporativ tajriba"],
            [
              Headset,
              "Долгосрочное сотрудничество",
              "Long-term partnership",
              "Uzoq muddatli hamkorlik",
            ],
          ].map(([Icon, ru, en, uz], i) => {
            const I = Icon as typeof Layers;
            return (
              <div className="benefit" key={i}>
                <I className="text-cyan mb-5" />
                <h3>{text(lang, ru as string, en as string, uz as string)}</h3>
              </div>
            );
          })}
        </div>
        <Ecosystem />
      </div>
      <ProjectCTA />
    </>
  );
}
export function PartnersPage() {
  const { lang } = useLanguage();
  return (
    <>
      <PageHeading
        eyebrow="TECHNOLOGY ECOSYSTEM"
        title={text(
          lang,
          "Технологии ведущих мировых производителей.",
          "Technology from the world’s leading manufacturers.",
          "Dunyoning yetakchi ishlab chiqaruvchilari texnologiyalari.",
        )}
        description={text(
          lang,
          "Подбираем оборудование и программные платформы под архитектуру, задачи и требования заказчика.",
          "We select equipment and software platforms to match your architecture, goals and requirements.",
          "Arxitektura, vazifalar va talablaringizga mos uskunalar va dasturiy platformalarni tanlaymiz.",
        )}
      />
      <div className="container page-content">
        <h2 className="content-title">
          {text(
            lang,
            "Технологические производители",
            "Technology manufacturers",
            "Texnologiya ishlab chiqaruvchilari",
          )}
        </h2>
        <div className="partners-grid">
          {manufacturers.map((m, i) => {
            const pointer = logoPointers["/src/assets/" + logoNames[i] + "-logo.svg.asset.json"];
            return (
              <div key={m} className="manufacturer-cell">
                {pointer ? (
                  <div className="vendor-logo">
                    <img src={assetUrl(pointer.url)} alt={m} />
                    <span>{m}</span>
                  </div>
                ) : (
                  <span>{m}</span>
                )}
              </div>
            );
          })}
        </div>
        <h2 className="content-title">
          {text(
            lang,
            "Официальные партнёры NOSTROMO",
            "Official NOSTROMO partners",
            "NOSTROMO rasmiy hamkorlari",
          )}
        </h2>
        <p className="body-copy">
          {text(
            lang,
            "Информация об официальных партнёрах будет опубликована после подтверждения статуса. Перечень производителей не означает наличия официальной авторизации или сертификации.",
            "Official partners will be listed once their status is confirmed. The manufacturer list does not imply official authorization or certification.",
            "Rasmiy hamkorlar maqomi tasdiqlanganidan soʻng eʼlon qilinadi. Ishlab chiqaruvchilar roʻyxati rasmiy avtorizatsiya yoki sertifikat mavjudligini anglatmaydi.",
          )}
        </p>
      </div>
      <ProjectCTA />
    </>
  );
}
export function IndustriesPage() {
  const { lang } = useLanguage();
  return (
    <>
      <PageHeading
        eyebrow="INDUSTRY SOLUTIONS"
        title={text(
          lang,
          "Технологии для ключевых отраслей экономики.",
          "Technology for the economy’s key industries.",
          "Iqtisodiyotning muhim sohalari uchun texnologiyalar.",
        )}
        description={text(
          lang,
          "Разные отрасли — разные задачи. Единый подход к надёжности, безопасности и развитию.",
          "Different industries. Different challenges. One approach to reliability, security and growth.",
          "Turli sohalar — turli vazifalar. Ishonchlilik, xavfsizlik va rivojlanishga yagona yondashuv.",
        )}
      />
      <div className="container page-content industry-details">
        {industries.map((v, i) => (
          <div className="industry-detail" key={i}>
            <span>0{i + 1}</span>
            <h3>{localized(v.slice(0, 3), lang)}</h3>
            <p>{localized(v.slice(3), lang)}</p>
            <Button asChild variant="link" className="px-0 mt-5">
              <Link to="/contacts">
                {text(lang, "Обсудить задачу", "Discuss your needs", "Vazifani muhokama qilish")}
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
        ))}
      </div>
      <ProjectCTA />
    </>
  );
}
export function ProjectsPage() {
  const { lang } = useLanguage();
  const [industry, setIndustry] = useState("all");
  const [direction, setDirection] = useState("all");
  return (
    <>
      <PageHeading
        eyebrow="PROJECTS & EXPERIENCE"
        title={text(
          lang,
          "Решения, которые работают.",
          "Solutions that work.",
          "Ishlaydigan yechimlar.",
        )}
        description={text(
          lang,
          "Реальные задачи, продуманная архитектура и комплексная интеграция. Информация о проектах публикуется с согласия заказчиков.",
          "Real challenges, thoughtful architecture and integrated solutions. Project information is published with customer approval.",
          "Haqiqiy vazifalar, puxta arxitektura va kompleks integratsiya. Loyihalar mijoz roziligi bilan eʼlon qilinadi.",
        )}
      />
      <div className="container page-content">
        <div className="filter-bar">
          <select
            aria-label="Отрасль"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
          >
            <option value="all">
              {text(lang, "Все отрасли", "All industries", "Barcha sohalar")}
            </option>
            {industries.map((v, i) => (
              <option key={i} value={i}>
                {localized(v.slice(0, 3), lang)}
              </option>
            ))}
          </select>
          <select
            aria-label="Направление"
            value={direction}
            onChange={(e) => setDirection(e.target.value)}
          >
            <option value="all">
              {text(lang, "Все направления", "All solutions", "Barcha yoʻnalishlar")}
            </option>
            {solutions.map((v) => (
              <option value={v.slug} key={v.slug}>
                {localized(v.title, lang)}
              </option>
            ))}
          </select>
          {(industry !== "all" || direction !== "all") && (
            <Button
              variant="ghost"
              onClick={() => {
                setIndustry("all");
                setDirection("all");
              }}
            >
              {text(lang, "Сбросить", "Reset", "Tozalash")}
            </Button>
          )}
        </div>
        <div className="empty-state">
          <FolderOpen size={36} />
          <h3>
            {text(
              lang,
              "Проекты готовятся к публикации",
              "Projects are being prepared for publication",
              "Loyihalar eʼlon qilish uchun tayyorlanmoqda",
            )}
          </h3>
          <p>
            {text(
              lang,
              "Подтверждённые кейсы пока не опубликованы. Обсудите с нами вашу задачу — подберём подходящее направление решения.",
              "Verified case studies are not published yet. Tell us about your needs and we will find the right solution.",
              "Tasdiqlangan loyihalar hali eʼlon qilinmagan. Vazifangizni ayting — mos yechim yoʻnalishini tanlaymiz.",
            )}
          </p>
          <Button asChild className="mt-7">
            <Link to="/contacts">
              {text(lang, "Обсудить проект", "Discuss a project", "Loyihani muhokama qilish")}
              <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </div>
      <ProjectCTA />
    </>
  );
}
export function SolutionDetail({ slug }: { slug: string }) {
  const { lang } = useLanguage();
  const solution = solutions.find((s) => s.slug === slug);
  if (!solution) return null;
  const index = solutions.indexOf(solution);
  return (
    <>
      <PageHeading
        eyebrow={solution.name.toUpperCase()}
        title={localized(solution.title, lang) ?? solution.name}
        description={localized(solution.description, lang) ?? ""}
      />
      <div className="container page-content">
        <div className="detail-layout">
          <div>
            <img
              className="detail-image"
              src={index % 2 ? media.details[0] : media.poster}
              alt={solution.name}
            />
            <h2 className="content-title">
              {text(
                lang,
                "Инфраструктура под ваши задачи",
                "Infrastructure tailored to your needs",
                "Vazifalaringiz uchun infratuzilma",
              )}
            </h2>
            <p className="body-copy">
              {text(
                lang,
                "NOSTROMO объединяет анализ, проектирование, поставку и внедрение в единый процесс. Решение строится с учётом существующих систем, требований безопасности и планов развития бизнеса.",
                "NOSTROMO brings analysis, design, supply and deployment into one process. Your solution considers existing systems, security requirements and business growth.",
                "NOSTROMO tahlil, loyihalash, yetkazib berish va joriy etishni yagona jarayonga birlashtiradi. Yechim mavjud tizimlar, xavfsizlik talablari va biznes rivojlanishini hisobga oladi.",
              )}
            </p>
          </div>
          <div className="detail-panel">
            <h2 className="content-title">
              {text(lang, "Что входит в решение", "Solution scope", "Yechim tarkibi")}
            </h2>
            {(lang === "RU"
              ? solution.items
              : [
                  solution.name,
                  text(
                    lang,
                    "Анализ и проектирование",
                    "Analysis & design",
                    "Tahlil va loyihalash",
                  ),
                  text(
                    lang,
                    "Подбор и интеграция оборудования",
                    "Equipment selection & integration",
                    "Uskunalarni tanlash va integratsiya",
                  ),
                  text(
                    lang,
                    "Внедрение и настройка",
                    "Deployment & configuration",
                    "Joriy etish va sozlash",
                  ),
                  text(
                    lang,
                    "Поддержка и сопровождение",
                    "Support & maintenance",
                    "Yordam va xizmat",
                  ),
                ]
            ).map((v) => (
              <div className="list-item" key={v}>
                <Check size={17} />
                {v}
              </div>
            ))}
            <Button asChild className="mt-8">
              <Link to="/contacts">
                {text(lang, "Запросить решение", "Request a solution", "Yechim soʻrash")}
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
        <div className="benefits">
          {[
            [
              "Надёжность",
              "Reliability",
              "Ishonchlilik",
              "Архитектура с учётом требований доступности и непрерывности бизнеса.",
              "Designed for availability and business continuity.",
              "Mavjudlik va biznes uzluksizligi uchun arxitektura.",
            ],
            [
              "Масштабируемость",
              "Scalability",
              "Kengayish",
              "Возможность развивать инфраструктуру по мере роста потребностей.",
              "Room to grow as your requirements evolve.",
              "Ehtiyojlar ortishi bilan infratuzilmani rivojlantirish.",
            ],
            [
              "Единая интеграция",
              "Unified integration",
              "Yagona integratsiya",
              "Согласованная работа компонентов в общей цифровой среде.",
              "Components working together in one digital environment.",
              "Yagona raqamli muhitda qismlarning uygʻun ishlashi.",
            ],
          ].map((v) => (
            <div className="benefit" key={v[0]}>
              <h3>{localized(v.slice(0, 3), lang)}</h3>
              <p>{localized(v.slice(3), lang)}</p>
            </div>
          ))}
        </div>
        <h2 className="content-title">
          {text(lang, "Сценарии применения", "Use cases", "Qoʻllash holatlari")}
        </h2>
        <p className="body-copy">
          {text(
            lang,
            "Запуск новых корпоративных сервисов, модернизация существующих систем, развитие распределённой инфраструктуры и повышение защищённости данных. Конкретный состав решения определяется после анализа ваших задач.",
            "Launching enterprise services, upgrading existing systems, expanding distributed infrastructure and protecting data. The exact scope follows an analysis of your requirements.",
            "Yangi korporativ xizmatlar, mavjud tizimlarni yangilash, taqsimlangan infratuzilmani rivojlantirish va maʼlumotlar himoyasi. Aniq tarkib vazifalaringiz tahlilidan soʻng belgilanadi.",
          )}
        </p>
        <Button asChild variant="ghost" className="px-0 mt-8">
          <Link to="/solutions">
            {text(lang, "Все решения", "All solutions", "Barcha yechimlar")}
            <ArrowRight />
          </Link>
        </Button>
      </div>
      <ProjectCTA />
    </>
  );
}
