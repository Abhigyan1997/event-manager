import { env } from '@/env';
import { Feed } from '@repo/cms/components/feed'; // keep if Feed exists
import { Button } from '@repo/design-system/components/ui/button';
import type { Dictionary } from '@repo/internationalization';
import { MoveRight, PhoneCall } from 'lucide-react';
import Link from 'next/link';

// Ensure NEXT_PUBLIC_APP_URL exists on env
// If using a custom env module, update its type and value accordingly

type HeroProps = {
  dictionary: Dictionary;
};

// Mock query result shape (replace later with real CMS/DB query)
type BlogPost = {
  _slug: string;
};

export const Hero = async ({ dictionary }: HeroProps) => {
  // Replace this with your actual DB/API call
  const latestPost: BlogPost = { _slug: 'welcome-to-our-blog' };

  return (
    <div className="w-full">
      <div className="container mx-auto">
        <div className="flex flex-col items-center justify-center gap-8 py-20 lg:py-40">
          <div>
            <Button variant="secondary" size="sm" className="gap-4" asChild>
              <Link href={`/blog/${latestPost._slug}`}>
                {dictionary.web.home.hero.announcement}{' '}
                <MoveRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="flex flex-col gap-4">
            <h1 className="max-w-2xl text-center font-regular text-5xl tracking-tighter md:text-7xl">
              {dictionary.web.home.meta.title}
            </h1>
            <p className="max-w-2xl text-center text-lg text-muted-foreground leading-relaxed tracking-tight md:text-xl">
              {dictionary.web.home.meta.description}
            </p>
          </div>

          <div className="flex flex-row gap-3">
            <Button size="lg" className="gap-4" variant="outline" asChild>
              <Link href="/contact">
                Get in touch <PhoneCall className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" className="gap-4" asChild>
              <Link href={env.NEXT_PUBLIC_APP_URL}>
                Sign up <MoveRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
