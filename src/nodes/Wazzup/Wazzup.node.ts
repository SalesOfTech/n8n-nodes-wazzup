import type {
	IDataObject,
	IExecuteFunctions,
	ILoadOptionsFunctions,
	INodeExecutionData,
	INodePropertyOptions,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';

import { wazzupApiRequest } from './GenericFunctions';

export class Wazzup implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Wazzup',
		name: 'wazzup',
		icon: 'file:wazzup.svg',
		group: ['transform'],
		version: 1,
		description: 'Interact with Wazzup API',
		defaults: {
			name: 'Wazzup',
		},
		inputs: ['main'],
		outputs: ['main'],
		credentials: [
			{
				name: 'wazzupApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Channel',
						value: 'channel',
					},
					{
						name: 'Message',
						value: 'message',
					},
					{
						name: 'Webhook',
						value: 'webhook',
					},
				],
				default: 'message',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['channel'] } },
				options: [
					{
						name: 'Get All',
						value: 'getAll',
						action: 'Get all channels',
					},
				],
				default: 'getAll',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['message'] } },
				options: [
					{
						name: 'Delete',
						value: 'delete',
						action: 'Delete a message',
					},
					{
						name: 'Edit',
						value: 'edit',
						action: 'Edit a message',
					},
					{
						name: 'Send',
						value: 'send',
						action: 'Send a message',
					},
				],
				default: 'send',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['webhook'] } },
				options: [
					{
						name: 'Get',
						value: 'get',
						action: 'Get webhook settings',
					},
					{
						name: 'Set',
						value: 'set',
						action: 'Set webhook settings',
					},
				],
				default: 'get',
			},
			{
				displayName: 'Channel ID',
				name: 'channelId',
				type: 'options',
				typeOptions: {
					loadOptionsMethod: 'getChannels',
				},
				displayOptions: {
					show: {
						resource: ['message'],
						operation: ['send'],
					},
				},
				default: '',
				required: true,
			},
			{
				displayName: 'Chat Type',
				name: 'chatType',
				type: 'options',
				displayOptions: {
					show: {
						resource: ['message'],
						operation: ['send'],
					},
				},
				options: [
					{ name: 'WhatsApp', value: 'whatsapp' },
					{ name: 'Viber', value: 'viber' },
					{ name: 'Instagram', value: 'instagram' },
					{ name: 'Telegram', value: 'telegram' },
					{ name: 'WhatsApp Group', value: 'whatsgroup' },
				],
				default: 'whatsapp',
				required: true,
			},
			{
				displayName: 'Chat ID',
				name: 'chatId',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['message'],
						operation: ['send'],
					},
				},
				default: '',
				required: true,
				description: 'Phone number / username / messenger-side chat id',
			},
			{
				displayName: 'Text',
				name: 'text',
				type: 'string',
				typeOptions: {
					rows: 3,
				},
				displayOptions: {
					show: {
						resource: ['message'],
						operation: ['send', 'edit'],
					},
				},
				default: '',
				description: 'Message text',
			},
			{
				displayName: 'Media URL',
				name: 'contentUri',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['message'],
						operation: ['send', 'edit'],
					},
				},
				default: '',
				description: 'Public URL to media file',
			},
			{
				displayName: 'Message ID',
				name: 'messageId',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['message'],
						operation: ['edit', 'delete'],
					},
				},
				default: '',
				required: true,
				description: 'Wazzup message id',
			},
			{
				displayName: 'CRM User ID',
				name: 'crmUserId',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['message'],
						operation: ['edit'],
					},
				},
				default: '',
				description: 'CRM user ID for edit operation',
			},
			{
				displayName: 'Additional Fields',
				name: 'additionalFields',
				type: 'collection',
				displayOptions: {
					show: {
						resource: ['message'],
						operation: ['send'],
					},
				},
				default: {},
				options: [
					{
						displayName: 'CRM Message ID',
						name: 'crmMessageId',
						type: 'string',
						default: '',
					},
					{
						displayName: 'CRM User ID',
						name: 'crmUserId',
						type: 'string',
						default: '',
					},
					{
						displayName: 'Reference Message ID',
						name: 'refMessageId',
						type: 'string',
						default: '',
					},
				],
			},
			{
				displayName: 'Webhook URL',
				name: 'webhooksUri',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['webhook'],
						operation: ['set'],
					},
				},
				default: '',
				required: true,
			},
			{
				displayName: 'Subscriptions',
				name: 'subscriptions',
				type: 'collection',
				displayOptions: {
					show: {
						resource: ['webhook'],
						operation: ['set'],
					},
				},
				default: {},
				options: [
					{
						displayName: 'Messages And Statuses',
						name: 'messagesAndStatuses',
						type: 'boolean',
						default: true,
					},
					{
						displayName: 'Contacts And Deals Creation',
						name: 'contactsAndDealsCreation',
						type: 'boolean',
						default: false,
					},
					{
						displayName: 'Channels Updates',
						name: 'channelsUpdates',
						type: 'boolean',
						default: false,
					},
					{
						displayName: 'Template Status',
						name: 'templateStatus',
						type: 'boolean',
						default: false,
					},
				],
			},
		],
	};

	methods = {
		loadOptions: {
			async getChannels(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
				const response = await wazzupApiRequest.call(this, 'GET', '/channels');
				return (response as IDataObject[]).map((channel) => {
					const name = `${channel.transport as string}: ${channel.plainId as string}`;
					return {
						name,
						value: channel.channelId as string,
					};
				});
			},
		},
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const resource = this.getNodeParameter('resource', i) as string;
				const operation = this.getNodeParameter('operation', i) as string;
				let responseData: IDataObject | IDataObject[] = {};

				if (resource === 'channel') {
					if (operation === 'getAll') {
						responseData = await wazzupApiRequest.call(this, 'GET', '/channels');
					}
				}

				if (resource === 'message') {
					if (operation === 'send') {
						const channelId = this.getNodeParameter('channelId', i) as string;
						const chatType = this.getNodeParameter('chatType', i) as string;
						const chatId = this.getNodeParameter('chatId', i) as string;
						const text = this.getNodeParameter('text', i) as string;
						const contentUri = this.getNodeParameter('contentUri', i) as string;
						const additionalFields = this.getNodeParameter(
							'additionalFields',
							i,
						) as IDataObject;

						if (!text && !contentUri) {
							throw new NodeOperationError(
								this.getNode(),
								'At least one field is required: Text or Media URL',
								{ itemIndex: i },
							);
						}
						if (text && contentUri) {
							throw new NodeOperationError(
								this.getNode(),
								'You can send either Text or Media URL, not both',
								{ itemIndex: i },
							);
						}

						const body: IDataObject = {
							channelId,
							chatType,
							chatId,
						};

						if (text) body.text = text;
						if (contentUri) body.contentUri = contentUri;

						if (additionalFields.crmMessageId) body.crmMessageId = additionalFields.crmMessageId;
						if (additionalFields.crmUserId) body.crmUserId = additionalFields.crmUserId;
						if (additionalFields.refMessageId) body.refMessageId = additionalFields.refMessageId;

						responseData = await wazzupApiRequest.call(this, 'POST', '/message', body);
					}

					if (operation === 'edit') {
						const messageId = this.getNodeParameter('messageId', i) as string;
						const text = this.getNodeParameter('text', i) as string;
						const contentUri = this.getNodeParameter('contentUri', i) as string;

						if (!text && !contentUri) {
							throw new NodeOperationError(
								this.getNode(),
								'At least one field is required: Text or Media URL',
								{ itemIndex: i },
							);
						}
						if (text && contentUri) {
							throw new NodeOperationError(
								this.getNode(),
								'You can set either Text or Media URL, not both',
								{ itemIndex: i },
							);
						}
						const crmUserId = this.getNodeParameter('crmUserId', i) as string;

						const body: IDataObject = {};
						if (text) body.text = text;
						if (contentUri) body.contentUri = contentUri;
						if (crmUserId) body.crmUserId = crmUserId;

						responseData = await wazzupApiRequest.call(this, 'PATCH', `/message/${messageId}`, body);
					}

					if (operation === 'delete') {
						const messageId = this.getNodeParameter('messageId', i) as string;
						responseData = await wazzupApiRequest.call(this, 'DELETE', `/message/${messageId}`);
					}
				}

				if (resource === 'webhook') {
					if (operation === 'get') {
						responseData = await wazzupApiRequest.call(this, 'GET', '/webhooks');
					}

					if (operation === 'set') {
						const webhooksUri = this.getNodeParameter('webhooksUri', i) as string;
						const subscriptions = this.getNodeParameter('subscriptions', i) as IDataObject;
						const body: IDataObject = {
							webhooksUri,
							subscriptions,
						};
						responseData = await wazzupApiRequest.call(this, 'PATCH', '/webhooks', body);
					}
				}

				if (Array.isArray(responseData)) {
					returnData.push(...this.helpers.returnJsonArray(responseData));
				} else {
					returnData.push({ json: responseData });
				}
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({ json: { error: (error as Error).message }, pairedItem: { item: i } });
					continue;
				}
				throw error;
			}
		}

		return [returnData];
	}
}
