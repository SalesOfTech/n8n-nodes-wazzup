import type { ICredentialType, INodeProperties } from 'n8n-workflow';

export class WazzupApi implements ICredentialType {
	name = 'wazzupApi';

	displayName = 'Wazzup API';

	documentationUrl = 'https://wazzup24.com/help/api-en/authorization/';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description: 'Wazzup API key from "Integration with CRM" section',
		},
		{
			displayName: 'Base URL',
			name: 'baseUrl',
			type: 'string',
			default: 'https://api.wazzup24.com/v3',
			required: true,
			description: 'Wazzup API base URL',
		},
	];

	authenticate = {
		type: 'generic' as const,
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	test = {
		request: {
			baseURL: '={{$credentials.baseUrl}}',
			url: '/channels',
			method: 'GET' as const,
		},
	};
}
