import { Link } from 'react-router-dom';
import { Empty } from '../components/ui';

export default function NotFound({ what = 'page' }: { what?: string }) {
  return (
    <div className="page">
      <Empty icon="info" title={`This ${what} does not exist`}>
        The link may be outdated. <Link to="/">Go to the home page</Link> or <Link to="/courses">browse all courses</Link>.
      </Empty>
    </div>
  );
}
