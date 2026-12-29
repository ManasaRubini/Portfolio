import SectionHeading from '../components/SectionHeading';
import AchievementCard from '../components/AchievementCard';
import { achievements } from '../data/achievements';

export default function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Achievements"
          title="Milestones That Matter"
          subtitle="Recognition earned through collaborative problem-solving, applied engineering, and building practical solutions."
          id="achievements-heading"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {achievements.map((achievement, index) => (
            <AchievementCard
              key={achievement.id}
              achievement={achievement}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
