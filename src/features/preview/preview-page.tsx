import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { api, ApiError } from '../../shared/api';
import { buttonClass } from '../../shared/button';
import { Page, PageTitle } from '../../shared/layout';
import { Bone, Skeleton } from '../../shared/skeleton/skeleton';
import { BrokenArt } from '../art/broken-art';

const HomeLink = () => (
  <p className="text-center">
    <Link to="/" className={buttonClass('primary')}>
      Shorten a Link
    </Link>
  </p>
);

/** sinta.li/abc+ shows where abc goes. a plain unknown ending lands here too */
export function PreviewPage() {
  const path = useParams()['*'] ?? '';
  const slug = /^([a-z0-9_-]{3,32})\+?$/i.exec(path)?.[1].toLowerCase();
  const [link, setLink] = useState<{ url: string; createdAt: number }>();
  const [error, setError] = useState<ApiError>();

  useEffect(() => {
    setLink(undefined);
    setError(undefined);
    if (!slug) return setError(new ApiError('', undefined, 404));
    let current = true;
    api<{ url: string; createdAt: number }>(`/links/${slug}`).then(
      (found) => current && setLink(found),
      (err) => current && setError(err),
    );
    return () => {
      current = false;
    };
  }, [slug]);

  if (error?.status === 404)
    return (
      <Page>
        <PageTitle title="This link isn’t here.">It may have been deleted, or the address has a typo. Check it and try again.</PageTitle>
        <div className="mb-10">
          <BrokenArt />
        </div>
        <HomeLink />
      </Page>
    );
  if (error)
    return (
      <Page>
        <PageTitle title={error.status === 410 ? 'This link is turned off.' : 'We couldn’t open this link.'}>{error.message}</PageTitle>
        <div className="mb-10">
          <BrokenArt />
        </div>
        <HomeLink />
      </Page>
    );
  if (!link)
    return (
      <Page>
        <Skeleton label="Looking up this link">
          <Bone className="h-11 w-3/4" />
          <Bone className="mt-4 mb-10 h-5 w-2/3" />
          <div className="border-y border-line py-6">
            <Bone className="h-7 w-full" />
          </div>
          <Bone className="mx-auto mt-8 h-12 w-32" />
        </Skeleton>
      </Page>
    );
  return (
    <Page>
      <PageTitle title={`sinta.li/${slug}`}>Made on {new Date(link.createdAt).toLocaleDateString('en-US', { dateStyle: 'long' })}. It goes to:</PageTitle>
      <p className="border-y border-line py-6 text-lg break-all">{link.url}</p>
      <p className="mt-8 text-center">
        <a href={link.url} rel="noreferrer nofollow" className={buttonClass('primary')}>
          Visit Site
        </a>
      </p>
    </Page>
  );
}
