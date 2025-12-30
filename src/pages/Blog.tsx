import { ArticleCard } from '../components/ArticleCard';
import { useStore } from '../store/store';

const Blog = () => {
  const { articles } = useStore();
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-primary mb-8 text-center">Blog</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </main>
  );
};

export default Blog;
