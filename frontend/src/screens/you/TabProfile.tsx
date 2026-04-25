import type { User } from '../../types/user';
import { Chip } from '../../components/Chip';
import { HOBBIES_BY_ID } from '../../data/hobbiesIndex';

export function TabProfile({ user }: { user: User }) {
  return (
    <div className="px-4 py-4 space-y-4">
      <section>
        <h3 className="t-label mb-2">VIBE · 状态</h3>
        <p className="t-body italic block-flat px-3 py-2">"{user.distilled.vibe}"</p>
      </section>
      <section>
        <h3 className="t-label mb-2">LOOKING FOR · 想找</h3>
        <p className="t-body block-flat px-3 py-2">{user.onboarding.lookingFor}</p>
      </section>
      <section>
        <h3 className="t-label mb-2">INTERESTS · 兴趣</h3>
        <div className="flex flex-wrap gap-1">
          {user.distilled.interests.length > 0
            ? user.distilled.interests.map((it, i) => (
                <Chip key={i} variant="fill">{it.tag}{it.cn ? ` · ${it.cn}` : ''}</Chip>
              ))
            : user.onboarding.hobbies.map(id => {
                const h = HOBBIES_BY_ID[id];
                return <Chip key={id} variant="fill">{h?.emoji} {h?.en ?? id}</Chip>;
              })}
        </div>
      </section>
      {user.distilled.locationAnchors.length > 0 && (
        <section>
          <h3 className="t-label mb-2">WAYPOINTS · 据点</h3>
          <ul className="t-body space-y-1">
            {user.distilled.locationAnchors.map(p => <li key={p}>📍 {p}</li>)}
          </ul>
        </section>
      )}
    </div>
  );
}
