import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE = __ENV.BASE_URL || 'http://localhost:3000';

export let options = {
  vus: 20,
  duration: '1m',
  thresholds: {
    'http_req_duration': ['p(95)<1000'],
    'http_req_failed': ['rate<0.01'],
  },
};

export default function () {
  let res = http.get(`${BASE}/customers`);
  check(res, {
    'status 200': (r) => r.status === 200,
  });

  sleep(1);
}
