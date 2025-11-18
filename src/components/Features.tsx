import { Swords, Users, Trophy, Sparkles } from "lucide-react";
import { memo } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const features = [
  {
    icon: Swords,
    title: "Эпические битвы",
    description:
      "Сражайся с могущественными боссами и получай легендарные награды",
  },
  {
    icon: Users,
    title: "Играй с друзьями",
    description: "Создавай команды, соревнуйся и побеждай вместе",
  },
  {
    icon: Trophy,
    title: "Турниры",
    description: "Участвуй в еженедельных турнирах и выигрывай призы",
  },
  {
    icon: Sparkles,
    title: "Прокачка героя",
    description:
      "Развивай своего персонажа и открывай новые способности",
  },
];

const screenshots = [
  {
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1080&q=80",
    alt: "Игровой процесс (заменено)",
  },
  {
    url: "https://images.unsplash.com/photo-1525799894461-3cfe39b72d69?w=1080&q=80",
    alt: "Приключения и квесты",
  },
  {
    url: "https://images.unsplash.com/photo-1664092815283-19c6196f5319?w=1080&q=80",
    alt: "Неоновые эффекты",
  },
];

export const Features = memo(function Features() {
  return (
    <section className="relative px-4 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl text-white mb-3">
            Почему выбирают нас?
          </h2>
          <p className="text-purple-300">Увлекательный геймплей для всех</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-white/20 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-white text-xl mb-2">{feature.title}</h3>
                    <p className="text-purple-300">{feature.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Screenshots */}
        <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 sm:p-12">
          <h3 className="text-2xl sm:text-3xl text-white text-center mb-8">
            Игровой процесс
          </h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {screenshots.map((screenshot, i) => (
              <div
                key={i}
                className="aspect-[9/16] rounded-2xl border-2 border-white/30 overflow-hidden shadow-2xl hover:scale-105 transition-transform duration-300 bg-gradient-to-br from-purple-600/30 to-pink-600/30"
              >
                <ImageWithFallback
                  src={screenshot.url}
                  alt={screenshot.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
          <p className="text-center text-purple-300 text-sm mt-6">
            Захватывающая графика и динамичный геймплей ждут тебя!
          </p>
        </div>
      </div>
    </section>
  );
});
