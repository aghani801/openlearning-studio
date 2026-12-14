export const tools = [
  {
    "name": "alignment",
    "description": "Check objective coverage; does not establish mastery.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "objectives": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "id": {
                "type": "string",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_.-]{0,79}$"
              }
            },
            "required": [
              "id"
            ],
            "additionalProperties": false
          },
          "maxItems": 500
        },
        "lessons": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "id": {
                "type": "string",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_.-]{0,79}$"
              },
              "objectives": {
                "type": "array",
                "items": {
                  "type": "string",
                  "pattern": "^[A-Za-z0-9][A-Za-z0-9_.-]{0,79}$"
                },
                "maxItems": 500
              }
            },
            "required": [
              "id",
              "objectives"
            ],
            "additionalProperties": false
          },
          "maxItems": 500
        },
        "assessments": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "id": {
                "type": "string",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_.-]{0,79}$"
              },
              "objectives": {
                "type": "array",
                "items": {
                  "type": "string",
                  "pattern": "^[A-Za-z0-9][A-Za-z0-9_.-]{0,79}$"
                },
                "maxItems": 500
              }
            },
            "required": [
              "id",
              "objectives"
            ],
            "additionalProperties": false
          },
          "maxItems": 500
        }
      },
      "required": [
        "objectives",
        "lessons",
        "assessments"
      ],
      "additionalProperties": false
    },
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  },
  {
    "name": "localization",
    "description": "Compare translation IDs and placeholders; not linguistic certification.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "source": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "id": {
                "type": "string",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_.-]{0,79}$"
              },
              "text": {
                "type": "string",
                "maxLength": 100000
              }
            },
            "required": [
              "id",
              "text"
            ],
            "additionalProperties": false
          },
          "maxItems": 500
        },
        "target": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "id": {
                "type": "string",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_.-]{0,79}$"
              },
              "text": {
                "type": "string",
                "maxLength": 100000
              }
            },
            "required": [
              "id",
              "text"
            ],
            "additionalProperties": false
          },
          "maxItems": 500
        }
      },
      "required": [
        "source",
        "target"
      ],
      "additionalProperties": false
    },
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  },
  {
    "name": "branching",
    "description": "Check a branching graph for broken paths and unreachable nodes.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "start": {
          "type": "string",
          "pattern": "^[A-Za-z0-9][A-Za-z0-9_.-]{0,79}$"
        },
        "nodes": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "id": {
                "type": "string",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_.-]{0,79}$"
              },
              "terminal": {
                "type": "boolean"
              },
              "next": {
                "type": "array",
                "items": {
                  "type": "string",
                  "pattern": "^[A-Za-z0-9][A-Za-z0-9_.-]{0,79}$"
                },
                "maxItems": 500
              }
            },
            "required": [
              "id",
              "terminal",
              "next"
            ],
            "additionalProperties": false
          },
          "maxItems": 500
        }
      },
      "required": [
        "start",
        "nodes"
      ],
      "additionalProperties": false
    },
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  },
  {
    "name": "offline",
    "description": "Estimate asset download time and flag remote dependencies.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "mbps": {
          "type": "number",
          "minimum": 0.001,
          "maximum": 100000
        },
        "largeBytes": {
          "type": "number",
          "minimum": 0,
          "maximum": 1000000000000
        },
        "assets": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "id": {
                "type": "string",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_.-]{0,79}$"
              },
              "bytes": {
                "type": "integer",
                "minimum": 0,
                "maximum": 1000000000000
              },
              "remote": {
                "type": "boolean"
              }
            },
            "required": [
              "id",
              "bytes",
              "remote"
            ],
            "additionalProperties": false
          },
          "maxItems": 500
        }
      },
      "required": [
        "mbps",
        "assets"
      ],
      "additionalProperties": false
    },
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  },
  {
    "name": "microlearning",
    "description": "Review focus, estimated duration and practice against user-set targets.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "maxMinutes": {
          "type": "number",
          "minimum": 0.1,
          "maximum": 120
        },
        "lessons": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "id": {
                "type": "string",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_.-]{0,79}$"
              },
              "minutes": {
                "type": "number",
                "minimum": 0,
                "maximum": 1000000000000
              },
              "objectives": {
                "type": "array",
                "items": {
                  "type": "string",
                  "maxLength": 100000
                },
                "maxItems": 500
              },
              "practice": {
                "type": "boolean"
              }
            },
            "required": [
              "id",
              "minutes",
              "objectives",
              "practice"
            ],
            "additionalProperties": false
          },
          "maxItems": 500
        }
      },
      "required": [
        "lessons"
      ],
      "additionalProperties": false
    },
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  },
  {
    "name": "context_budget",
    "description": "Select required and optional context IDs within a byte budget; never send text to a provider.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "maxBytes": {
          "type": "number",
          "minimum": 1,
          "maximum": 10000000
        },
        "blocks": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "id": {
                "type": "string",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_.-]{0,79}$"
              },
              "text": {
                "type": "string",
                "maxLength": 100000
              },
              "required": {
                "type": "boolean"
              },
              "priority": {
                "type": "number",
                "minimum": 0,
                "maximum": 100
              }
            },
            "required": [
              "id",
              "text",
              "required"
            ],
            "additionalProperties": false
          },
          "maxItems": 500
        }
      },
      "required": [
        "maxBytes",
        "blocks"
      ],
      "additionalProperties": false
    },
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  },
  {
    "name": "usage_cost",
    "description": "Calculate approximate cost using caller-supplied token counts and prices.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "input": {
          "type": "integer",
          "minimum": 0,
          "maximum": 1000000000000
        },
        "cached": {
          "type": "integer",
          "minimum": 0,
          "maximum": 1000000000000
        },
        "output": {
          "type": "integer",
          "minimum": 0,
          "maximum": 1000000000000
        },
        "inputRate": {
          "type": "number",
          "minimum": 0,
          "maximum": 1000000000000
        },
        "cachedRate": {
          "type": "number",
          "minimum": 0,
          "maximum": 1000000000000
        },
        "outputRate": {
          "type": "number",
          "minimum": 0,
          "maximum": 1000000000000
        }
      },
      "required": [
        "input",
        "cached",
        "output",
        "inputRate",
        "cachedRate",
        "outputRate"
      ],
      "additionalProperties": false
    },
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  },
  {
    "name": "release",
    "description": "Review stated release gates; never approve or publish.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "humanApproved": {
          "type": "boolean"
        },
        "checks": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "id": {
                "type": "string",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_.-]{0,79}$"
              },
              "status": {
                "enum": [
                  "pass",
                  "fail",
                  "pending"
                ]
              },
              "evidence": {
                "type": "string",
                "maxLength": 100000
              }
            },
            "required": [
              "id",
              "status"
            ],
            "additionalProperties": false
          },
          "maxItems": 500
        }
      },
      "required": [
        "humanApproved",
        "checks"
      ],
      "additionalProperties": false
    },
    "annotations": {
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": false
    }
  }
];
