import {
  HttpBackend,
  HttpErrorResponse,
  HttpEvent,
  HttpEventType,
  HttpParams,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { Service } from '@angular/core';
import { catchError, concat, interval, map, Observable, switchMap, take, timer } from 'rxjs';
import { components } from '../api/schema';
import {
  ApplicationSort,
  ApplicationsQuery,
  ApplicationStatus,
  AssessmentRequest,
  DecisionRequest,
  InformationReplyRequest,
  ProjectProposal,
  RequestInformationRequest,
} from '../applications/applications-api';
import {
  CorrectFundingCallRequest,
  FundingCallsQuery,
  FundingCallStatus,
  LaunchFundingCallRequest,
} from '../funding-calls/funding-calls-api';
import { DemoApplications } from './demo-applications';
import { DemoFundingCalls } from './demo-funding-calls';
import { DemoOrganisations } from './demo-organisations';
import { currentPerson } from './demo-person';
import { loadState, saveState } from './demo-state';
import { notFound, Refusal } from './refusal';

type CreateApplicationRequest = components['schemas']['CreateApplicationRequest'];
type RegisterOrganisationRequest = components['schemas']['RegisterOrganisationRequest'];

const answerDelay = 250;
const ids = /[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}/g;

// Takes the place of Angular's own HTTP backend, so the rest of the app doesn't know it's a demo.
@Service()
export class DemoBackend implements HttpBackend {
  private readonly role = currentPerson().role;
  private readonly state = loadState();

  handle(request: HttpRequest<unknown>): Observable<HttpEvent<unknown>> {
    const { url } = request;
    const answer = timer(answerDelay).pipe(
      switchMap(async () => this.answer(request)),
      map((body) => new HttpResponse({ body: structuredClone(body), url })),
      catchError((error: unknown) => {
        throw error instanceof Refusal ? problemResponse(error, url) : error;
      }),
    );
    return request.body instanceof FormData ? concat(uploadProgress(), answer) : answer;
  }

  private answer(request: HttpRequest<unknown>): unknown {
    const answer = this.route(request);
    if (request.method !== 'GET') {
      saveState(this.state);
    }
    return answer;
  }

  private route({ method, url, params, body }: HttpRequest<unknown>): unknown {
    const now = new Date();
    const applications = new DemoApplications(this.state, this.role, now);
    const fundingCalls = new DemoFundingCalls(this.state, now);
    const organisations = new DemoOrganisations(this.state);
    const [id = '', documentId = ''] = url.match(ids) ?? [];

    switch (`${method} ${url.replace('/api/v1/', '').replaceAll(ids, ':id')}`) {
      case 'GET me':
        return { id: '00000000-0000-4000-8000-000000000001', roles: [this.role] };

      case 'GET fundingCalls':
        return fundingCalls.list(fundingCallsQueryOf(params));
      case 'POST fundingCalls':
        return fundingCalls.launch(body as LaunchFundingCallRequest);
      case 'GET fundingCalls/:id':
        return fundingCalls.get(id);
      case 'PUT fundingCalls/:id':
        return fundingCalls.correct(id, body as CorrectFundingCallRequest);

      case 'GET organisations':
        return organisations.find(params.get('enterpriseNumber') ?? '');
      case 'POST organisations':
        return organisations.register(body as RegisterOrganisationRequest);
      case 'GET organisations/:id':
        return organisations.get(id);

      case 'GET applications':
        return applications.list(applicationsQueryOf(params));
      case 'POST applications':
        return applications.create(body as CreateApplicationRequest);
      case 'GET applications/:id':
        return applications.get(id);
      case 'GET applications/:id/history':
        return { items: applications.history(id) };
      case 'PUT applications/:id/proposal':
        return applications.editProposal(id, body as ProjectProposal);
      case 'POST applications/:id/submission':
        return applications.submit(id);
      case 'POST applications/:id/informationRequest':
        return applications.requestInformation(id, body as RequestInformationRequest);
      case 'POST applications/:id/informationRequest/reply':
        return applications.reply(id, body as InformationReplyRequest);
      case 'GET applications/:id/assessment':
        return applications.assessment(id);
      case 'POST applications/:id/assessment':
        return applications.assess(id, body as AssessmentRequest);
      case 'GET applications/:id/decision':
        return applications.decision(id);
      case 'POST applications/:id/decision':
        return applications.decide(id, body as DecisionRequest);
      case 'POST applications/:id/documents':
        return applications.attachDocument(id, (body as FormData).get('file') as File);
      case 'DELETE applications/:id/documents/:id':
        return applications.removeDocument(id, documentId);
      case 'GET applications/:id/documents/:id/content':
        return samplePdf();

      default:
        throw notFound();
    }
  }
}

function applicationsQueryOf(params: HttpParams): ApplicationsQuery {
  return {
    page: Number(params.get('page')),
    pageSize: Number(params.get('pageSize')),
    sort: params.get('sort') as ApplicationSort,
    statuses: (params.getAll('status') ?? []) as ApplicationStatus[],
    fundingCallId: params.get('fundingCallId') ?? undefined,
  };
}

function fundingCallsQueryOf(params: HttpParams): FundingCallsQuery {
  return {
    page: Number(params.get('page')),
    pageSize: Number(params.get('pageSize')),
    statuses: (params.getAll('status') ?? []) as FundingCallStatus[],
  };
}

// The demo keeps a document's name and size but never its content, so each one opens as the sample.
async function samplePdf(): Promise<Blob> {
  const response = await fetch('/sample-document.pdf');
  return response.blob();
}

function uploadProgress(): Observable<HttpEvent<unknown>> {
  return interval(100).pipe(
    take(5),
    map((step) => ({ type: HttpEventType.UploadProgress, loaded: (step + 1) * 20, total: 100 })),
  );
}

function problemResponse({ status, code }: Refusal, url: string): HttpErrorResponse {
  return new HttpErrorResponse({
    status,
    url,
    error: { type: `urn:problem-type:civicgrant:${code}`, status },
  });
}
