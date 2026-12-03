import { Link } from "@tanstack/react-router";
import { Clock, School, ArrowRight, MapPin } from "lucide-react";
import { type Post, type PortalData, day, time } from "./model";
export function NewsCard({ post, data }: { post: Post; data: PortalData }) {
  const category = data.categories.find((c) => c.id === post.category_id)?.name;
  return (
    <Link to="/noticia/$id" params={{ id: post.id }} className="news-card">
      {post.image_url && (
        <img className="news-card-image" src={post.image_url} alt={post.title} loading="lazy" />
      )}
      <div className="news-card-content">
        <span className="text-category">{category}</span>
        <h3>{post.title}</h3>
        <p>{post.summary}</p>
        <div className="card-school">
          <School size={12} />
          {data.schools.find((s) => s.id === post.school_id)?.name ?? "Comunidade escolar"}
        </div>
        <div className="card-date">
          <Clock size={11} />
          <time>{day(post.kind === "event" ? post.event_at ?? post.published_at : post.published_at)}</time>
          <ArrowRight size={13} className="ml-auto text-primary" />
        </div>
      </div>
    </Link>
  );
}
export function EventItem({ post }: { post: Post }) {
  const date = post.event_at ?? post.published_at;
  return (
    <Link to="/noticia/$id" params={{ id: post.id }} className="event-item">
      <div className="event-date">
        <strong>
          {new Date(date).toLocaleDateString("pt-BR", {
            day: "2-digit",
            timeZone: "America/Sao_Paulo",
          })}
        </strong>
        <span>
          {new Date(date)
            .toLocaleDateString("pt-BR", { month: "short", timeZone: "America/Sao_Paulo" })
            .replace(".", "")}
        </span>
      </div>
      <div className="event-info">
        <h3>{post.title}</h3>
        <p>
          <Clock size={11} />
          {time(date)}
        </p>
        <p>
          <MapPin size={11} />
          {post.location}
        </p>
      </div>
    </Link>
  );
}
