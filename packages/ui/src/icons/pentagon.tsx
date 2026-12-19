import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pentagon. */
export function PentagonIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pentagon">
      <g data-part="crown">
        <path
          data-fill="solid"
          stroke="none"
          d="M6.9232 6.4585L11.1146 11.6915Q12 13.0602 12.8854 11.6915L17.0768 6.4585L16.2031 5.8237L12 5.3489L7.7969 5.8237Z"
        />
        <path
          data-fill="solid"
          d="M7.6109 5.9589L9.2979 4.7332C10.9597 3.5258 13.0403 3.5258 14.7021 4.7332L16.3891 5.9589"
        />
      </g>
      <g data-part="right">
        <path
          data-fill="solid"
          stroke="none"
          d="M15.7015 5.4593L12.0198 11.0626Q10.9917 12.3276 12.567 12.7467L18.8391 15.1159L19.1728 14.0888L18.3256 9.9447L16.5752 6.094Z"
        />
        <path
          data-fill="solid"
          d="M16.3891 5.9589L18.0761 7.1846C19.738 8.3919 20.3809 10.3707 19.7461 12.3243L19.1017 14.3075"
        />
      </g>
      <g data-part="lower-right">
        <path
          data-fill="solid"
          stroke="none"
          d="M19.3644 13.4991L12.8976 11.7292Q11.3768 11.1423 11.465 12.77L11.15 19.4672L12.23 19.4673L15.9094 17.3809L19.0307 14.5262Z"
        />
        <path
          data-fill="solid"
          d="M19.1017 14.3075L18.4574 16.2907C17.8226 18.2443 16.1394 19.4672 14.0853 19.4672L12 19.4672"
        />
      </g>
      <g data-part="lower-left">
        <path
          data-fill="solid"
          stroke="none"
          d="M12.85 19.4672L12.535 12.77Q12.6232 11.1423 11.1024 11.7292L4.6356 13.4991L4.9693 14.5262L8.0906 17.3809L11.77 19.4673Z"
        />
        <path
          data-fill="solid"
          d="M12 19.4672L9.9147 19.4672C7.8606 19.4672 6.1774 18.2443 5.5426 16.2907L4.8983 14.3075"
        />
      </g>
      <g data-part="left">
        <path
          data-fill="solid"
          stroke="none"
          d="M5.1609 15.1159L11.433 12.7467Q13.0083 12.3276 11.9802 11.0626L8.2985 5.4593L7.4248 6.094L5.6744 9.9447L4.8272 14.0888Z"
        />
        <path
          data-fill="solid"
          d="M4.8983 14.3075L4.2539 12.3243C3.6191 10.3707 4.262 8.3919 5.9239 7.1846L7.6109 5.9589"
        />
      </g>
    </AnimatedIcon>
  );
}
