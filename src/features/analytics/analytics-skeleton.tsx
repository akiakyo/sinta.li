import { Bone, Skeleton } from '../../shared/skeleton/skeleton';

const HEIGHTS = ['h-8', 'h-14', 'h-10', 'h-20', 'h-14', 'h-24', 'h-12'];

/** the same heights as the real chart and lists */
export const AnalyticsSkeleton = () => (
  <Skeleton label="Counting clicks" className="space-y-8 pt-4 pb-2">
    <div>
      <div className="flex h-6 items-center justify-between">
        <Bone className="h-4 w-44" />
        <Bone className="h-4 w-12" />
      </div>
      <div className="mt-4 grid grid-cols-7 gap-1.5 sm:gap-3">
        {HEIGHTS.map((h, i) => (
          <div key={i}>
            <div className="flex h-32 items-end justify-center border-b-2 border-line">
              <Bone className={`w-full max-w-11 ${h}`} />
            </div>
            <div className="mt-1 flex h-5 items-center justify-center">
              <Bone className="h-3 w-7" />
            </div>
          </div>
        ))}
      </div>
    </div>
    <div className="grid gap-8 sm:grid-cols-2">
      {[0, 1].map((list) => (
        <div key={list} className="space-y-3">
          <Bone className="h-4 w-28" />
          <Bone className="h-7 w-full" />
          <Bone className="h-7 w-2/3" />
        </div>
      ))}
    </div>
  </Skeleton>
);
