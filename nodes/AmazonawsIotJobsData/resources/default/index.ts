import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Describe Job Execution",
					"value": "Describe Job Execution",
					"action": "Describe Job Execution",
					"description": "Gets details of a job execution.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/things/{{$parameter[\"thingName\"]}}/jobs/{{$parameter[\"jobId\"]}}"
						}
					}
				},
				{
					"name": "Update Job Execution",
					"value": "Update Job Execution",
					"action": "Update Job Execution",
					"description": "Updates the status of a job execution.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/things/{{$parameter[\"thingName\"]}}/jobs/{{$parameter[\"jobId\"]}}"
						}
					}
				},
				{
					"name": "Get Pending Job Executions",
					"value": "Get Pending Job Executions",
					"action": "Get Pending Job Executions",
					"description": "Gets the list of all jobs for a thing that are not in a terminal status.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/things/{{$parameter[\"thingName\"]}}/jobs"
						}
					}
				},
				{
					"name": "Start Next Pending Job Execution",
					"value": "Start Next Pending Job Execution",
					"action": "Start Next Pending Job Execution",
					"description": "Gets and starts the next pending (status IN_PROGRESS or QUEUED) job execution for a thing.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/things/{{$parameter[\"thingName\"]}}/jobs/$next"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /things/{thingName}/jobs/{jobId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Job Execution"
					]
				}
			}
		},
		{
			"displayName": "Job ID",
			"name": "jobId",
			"required": true,
			"description": "The unique identifier assigned to this job when it was created.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Job Execution"
					]
				}
			}
		},
		{
			"displayName": "Thing Name",
			"name": "thingName",
			"required": true,
			"description": "The thing name associated with the device the job execution is running on.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Job Execution"
					]
				}
			}
		},
		{
			"displayName": "Include Job Document",
			"name": "includeJobDocument",
			"description": "Optional. When set to true, the response contains the job document. The default is false.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "includeJobDocument",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Job Execution"
					]
				}
			}
		},
		{
			"displayName": "Execution Number",
			"name": "executionNumber",
			"description": "Optional. A number that identifies a particular job execution on a particular device. If not specified, the latest job execution is returned.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "executionNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Job Execution"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Job Execution"
					]
				}
			}
		},
		{
			"displayName": "POST /things/{thingName}/jobs/{jobId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Execution"
					]
				}
			}
		},
		{
			"displayName": "Job ID",
			"name": "jobId",
			"required": true,
			"description": "The unique identifier assigned to this job when it was created.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Execution"
					]
				}
			}
		},
		{
			"displayName": "Thing Name",
			"name": "thingName",
			"required": true,
			"description": "The name of the thing associated with the device.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Execution"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "QUEUED",
			"description": "The new status for the job execution (IN_PROGRESS, FAILED, SUCCESS, or REJECTED). This must be specified on every update.",
			"options": [
				{
					"name": "QUEUED",
					"value": "QUEUED"
				},
				{
					"name": "IN PROGRESS",
					"value": "IN_PROGRESS"
				},
				{
					"name": "SUCCEEDED",
					"value": "SUCCEEDED"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				},
				{
					"name": "TIMED OUT",
					"value": "TIMED_OUT"
				},
				{
					"name": "REJECTED",
					"value": "REJECTED"
				},
				{
					"name": "REMOVED",
					"value": "REMOVED"
				},
				{
					"name": "CANCELED",
					"value": "CANCELED"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Execution"
					]
				}
			}
		},
		{
			"displayName": "Status Details",
			"name": "statusDetails",
			"type": "json",
			"default": "{}",
			"description": " Optional. A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged.",
			"routing": {
				"send": {
					"property": "statusDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Execution"
					]
				}
			}
		},
		{
			"displayName": "Step Timeout In Minutes",
			"name": "stepTimeoutInMinutes",
			"type": "number",
			"default": 0,
			"description": "Specifies the amount of time this device has to finish execution of this job. If the job execution status is not set to a terminal state before this timer expires, or before the timer is reset (by again calling <code>UpdateJobExecution</code>, setting the status to <code>IN_PROGRESS</code> and specifying a new timeout value in this field) the job execution status will be automatically set to <code>TIMED_OUT</code>. Note that setting or resetting this timeout has no effect on that job execution timeout which may have been specified when the job was created (<code>CreateJob</code> using field <code>timeoutConfig</code>).",
			"routing": {
				"send": {
					"property": "stepTimeoutInMinutes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Execution"
					]
				}
			}
		},
		{
			"displayName": "Expected Version",
			"name": "expectedVersion",
			"type": "number",
			"default": 0,
			"description": "Optional. The expected current version of the job execution. Each time you update the job execution, its version is incremented. If the version of the job execution stored in Jobs does not match, the update is rejected with a VersionMismatch error, and an ErrorResponse that contains the current job execution status data is returned. (This makes it unnecessary to perform a separate DescribeJobExecution request in order to obtain the job execution status data.)",
			"routing": {
				"send": {
					"property": "expectedVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Execution"
					]
				}
			}
		},
		{
			"displayName": "Include Job Execution State",
			"name": "includeJobExecutionState",
			"type": "boolean",
			"default": true,
			"description": "Optional. When included and set to true, the response contains the JobExecutionState data. The default is false.",
			"routing": {
				"send": {
					"property": "includeJobExecutionState",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Execution"
					]
				}
			}
		},
		{
			"displayName": "Include Job Document",
			"name": "includeJobDocument",
			"type": "boolean",
			"default": true,
			"description": "Optional. When set to true, the response contains the job document. The default is false.",
			"routing": {
				"send": {
					"property": "includeJobDocument",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Execution"
					]
				}
			}
		},
		{
			"displayName": "Execution Number",
			"name": "executionNumber",
			"type": "number",
			"default": 0,
			"description": "Optional. A number that identifies a particular job execution on a particular device.",
			"routing": {
				"send": {
					"property": "executionNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Execution"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Execution"
					]
				}
			}
		},
		{
			"displayName": "GET /things/{thingName}/jobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Pending Job Executions"
					]
				}
			}
		},
		{
			"displayName": "Thing Name",
			"name": "thingName",
			"required": true,
			"description": "The name of the thing that is executing the job.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Pending Job Executions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Pending Job Executions"
					]
				}
			}
		},
		{
			"displayName": "PUT /things/{thingName}/jobs/$next",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Next Pending Job Execution"
					]
				}
			}
		},
		{
			"displayName": "Thing Name",
			"name": "thingName",
			"required": true,
			"description": "The name of the thing associated with the device.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Next Pending Job Execution"
					]
				}
			}
		},
		{
			"displayName": "Status Details",
			"name": "statusDetails",
			"type": "json",
			"default": "{}",
			"description": "A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged.",
			"routing": {
				"send": {
					"property": "statusDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Next Pending Job Execution"
					]
				}
			}
		},
		{
			"displayName": "Step Timeout In Minutes",
			"name": "stepTimeoutInMinutes",
			"type": "number",
			"default": 0,
			"description": "Specifies the amount of time this device has to finish execution of this job. If the job execution status is not set to a terminal state before this timer expires, or before the timer is reset (by calling <code>UpdateJobExecution</code>, setting the status to <code>IN_PROGRESS</code> and specifying a new timeout value in field <code>stepTimeoutInMinutes</code>) the job execution status will be automatically set to <code>TIMED_OUT</code>. Note that setting this timeout has no effect on that job execution timeout which may have been specified when the job was created (<code>CreateJob</code> using field <code>timeoutConfig</code>).",
			"routing": {
				"send": {
					"property": "stepTimeoutInMinutes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Next Pending Job Execution"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Next Pending Job Execution"
					]
				}
			}
		},
];
