import identity from "lodash.identity";
import pickBy from "lodash.pickby";
import { fillApiPath } from "@node-sdk/utils";
import { Logger } from "@node-sdk/typings";
import { formatErrors } from "@node-sdk/client/utils";
import { IRequestOptions } from "@node-sdk/code-gen/types";
import { IPayload } from "@node-sdk/client/types";
import { HttpInstance } from "@node-sdk/typings/http";
import { stringify } from "qs";
import corehr from "./corehr";

// auto gen
export default abstract class Client extends corehr {
    declare tokenManager;

    declare domain;

    declare logger: Logger;

    declare httpInstance: HttpInstance;

    abstract formatPayload(
        // eslint-disable-next-line no-unused-vars
        payload?: IPayload,
        // eslint-disable-next-line no-unused-vars
        options?: IRequestOptions
    ): Promise<Required<IPayload>>;

    /**

         */
    coworker = {
        v1: {
            /**
             * agent_employee.session
             */
            agentEmployeeSession: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=coworker&resource=agent_employee.session&apiName=create&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=create&project=coworker&resource=agent_employee.session&version=v1 document }
                 *
                 * 创建会话
                 *
                 * 为指定的 AI 同事创建空会话。返回的 `session_id` 是会话的唯一标识。创建会话不会触发 AI 回复。
                 */
                create: async (
                    payload?: {
                        data?: { client_token?: string };
                        path: { agent_employee_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code: number;
                                msg: string;
                                data?: { session_id: string };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/coworker/v1/agent_employees/:agent_employee_id/sessions`,
                                path
                            ),
                            method: "POST",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                listWithIterator: async (
                    payload?: {
                        params?: {
                            page_size?: number;
                            page_token?: string;
                            include_last_message?: boolean;
                        };
                        path: { agent_employee_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const sendRequest = async (innerPayload: {
                        headers: any;
                        params: any;
                        data: any;
                    }) => {
                        const res = await this.httpInstance
                            .request<any, any>({
                                url: fillApiPath(
                                    `${this.domain}/open-apis/coworker/v1/agent_employees/:agent_employee_id/sessions`,
                                    path
                                ),
                                method: "GET",
                                headers: pickBy(innerPayload.headers, identity),
                                params: pickBy(innerPayload.params, identity),
                                data,
                                paramsSerializer: (params) =>
                                    stringify(params, {
                                        arrayFormat: "repeat",
                                    }),
                            })
                            .catch((e) => {
                                this.logger.error(formatErrors(e));
                            });
                        return res;
                    };

                    const Iterable = {
                        async *[Symbol.asyncIterator]() {
                            let hasMore = true;
                            let pageToken;

                            while (hasMore) {
                                try {
                                    const res = await sendRequest({
                                        headers,
                                        params: {
                                            ...params,
                                            page_token: pageToken,
                                        },
                                        data,
                                    });

                                    const {
                                        // @ts-ignore
                                        has_more,
                                        // @ts-ignore
                                        page_token,
                                        // @ts-ignore
                                        next_page_token,
                                        ...rest
                                    } =
                                        (
                                            res as {
                                                code: number;
                                                msg: string;
                                                data?: {
                                                    sessions: Array<{
                                                        session_id: string;
                                                        update_time: number;
                                                        last_message?: {
                                                            message_id: string;
                                                            role: string;
                                                            status?: string;
                                                            content_blocks: Array<{
                                                                type: string;
                                                                id?: string;
                                                                status?: string;
                                                                title?: string;
                                                                detail?: string;
                                                                text?: string;
                                                            }>;
                                                            create_time: number;
                                                            error?: {
                                                                code: number;
                                                                message: string;
                                                            };
                                                        };
                                                    }>;
                                                    has_more: boolean;
                                                    page_token?: string;
                                                };
                                            }
                                        )?.data || {};

                                    yield rest;

                                    hasMore = Boolean(has_more);
                                    pageToken = page_token || next_page_token;
                                } catch (e) {
                                    yield null;
                                    break;
                                }
                            }
                        },
                    };

                    return Iterable;
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=coworker&resource=agent_employee.session&apiName=list&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=list&project=coworker&resource=agent_employee.session&version=v1 document }
                 *
                 * 列出会话
                 *
                 * 按会话最近更新时间从新到旧，列出当前调用身份与指定 AI 同事的会话。
                 */
                list: async (
                    payload?: {
                        params?: {
                            page_size?: number;
                            page_token?: string;
                            include_last_message?: boolean;
                        };
                        path: { agent_employee_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code: number;
                                msg: string;
                                data?: {
                                    sessions: Array<{
                                        session_id: string;
                                        update_time: number;
                                        last_message?: {
                                            message_id: string;
                                            role: string;
                                            status?: string;
                                            content_blocks: Array<{
                                                type: string;
                                                id?: string;
                                                status?: string;
                                                title?: string;
                                                detail?: string;
                                                text?: string;
                                            }>;
                                            create_time: number;
                                            error?: {
                                                code: number;
                                                message: string;
                                            };
                                        };
                                    }>;
                                    has_more: boolean;
                                    page_token?: string;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/coworker/v1/agent_employees/:agent_employee_id/sessions`,
                                path
                            ),
                            method: "GET",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
            },
            /**
             * session.message
             */
            sessionMessage: {
                listWithIterator: async (
                    payload?: {
                        params?: { page_size?: number; page_token?: string };
                        path: { session_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const sendRequest = async (innerPayload: {
                        headers: any;
                        params: any;
                        data: any;
                    }) => {
                        const res = await this.httpInstance
                            .request<any, any>({
                                url: fillApiPath(
                                    `${this.domain}/open-apis/coworker/v1/sessions/:session_id/messages`,
                                    path
                                ),
                                method: "GET",
                                headers: pickBy(innerPayload.headers, identity),
                                params: pickBy(innerPayload.params, identity),
                                data,
                                paramsSerializer: (params) =>
                                    stringify(params, {
                                        arrayFormat: "repeat",
                                    }),
                            })
                            .catch((e) => {
                                this.logger.error(formatErrors(e));
                            });
                        return res;
                    };

                    const Iterable = {
                        async *[Symbol.asyncIterator]() {
                            let hasMore = true;
                            let pageToken;

                            while (hasMore) {
                                try {
                                    const res = await sendRequest({
                                        headers,
                                        params: {
                                            ...params,
                                            page_token: pageToken,
                                        },
                                        data,
                                    });

                                    const {
                                        // @ts-ignore
                                        has_more,
                                        // @ts-ignore
                                        page_token,
                                        // @ts-ignore
                                        next_page_token,
                                        ...rest
                                    } =
                                        (
                                            res as {
                                                code: number;
                                                msg: string;
                                                data?: {
                                                    messages: Array<{
                                                        message_id: string;
                                                        role: string;
                                                        status?: string;
                                                        content_blocks: Array<{
                                                            type: string;
                                                            id?: string;
                                                            status?: string;
                                                            title?: string;
                                                            detail?: string;
                                                            text?: string;
                                                        }>;
                                                        create_time: number;
                                                        error?: {
                                                            code: number;
                                                            message: string;
                                                        };
                                                    }>;
                                                    has_more: boolean;
                                                    page_token?: string;
                                                };
                                            }
                                        )?.data || {};

                                    yield rest;

                                    hasMore = Boolean(has_more);
                                    pageToken = page_token || next_page_token;
                                } catch (e) {
                                    yield null;
                                    break;
                                }
                            }
                        },
                    };

                    return Iterable;
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=coworker&resource=session.message&apiName=list&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=list&project=coworker&resource=session.message&version=v1 document }
                 *
                 * 列出历史消息
                 *
                 * 按时间从新到旧分页获取会话中的用户消息和 AI 回复，包括正在生成的回复。重新打开会话时，可用 AI 回复的消息标识 `message_id` 查询生成进度。
                 */
                list: async (
                    payload?: {
                        params?: { page_size?: number; page_token?: string };
                        path: { session_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code: number;
                                msg: string;
                                data?: {
                                    messages: Array<{
                                        message_id: string;
                                        role: string;
                                        status?: string;
                                        content_blocks: Array<{
                                            type: string;
                                            id?: string;
                                            status?: string;
                                            title?: string;
                                            detail?: string;
                                            text?: string;
                                        }>;
                                        create_time: number;
                                        error?: {
                                            code: number;
                                            message: string;
                                        };
                                    }>;
                                    has_more: boolean;
                                    page_token?: string;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/coworker/v1/sessions/:session_id/messages`,
                                path
                            ),
                            method: "GET",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=coworker&resource=session.message&apiName=create&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=create&project=coworker&resource=session.message&version=v1 document }
                 *
                 * 发送消息
                 *
                 * 向指定会话发送一条文本消息并触发 AI 回复。请求受理后，消息数组 `data.messages` 依次返回用户消息和 AI 回复的快照。可通过发送方角色 `role` 区分两条消息，`user` 表示用户，`assistant` 表示 AI 同事。
                 */
                create: async (
                    payload?: {
                        data: {
                            content_blocks: Array<{
                                type: string;
                                text: string;
                            }>;
                            client_token?: string;
                        };
                        path: { session_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code: number;
                                msg: string;
                                data?: {
                                    messages: Array<{
                                        message_id: string;
                                        role: string;
                                        status?: string;
                                        content_blocks: Array<{
                                            type: string;
                                            id?: string;
                                            status?: string;
                                            title?: string;
                                            detail?: string;
                                            text?: string;
                                        }>;
                                        create_time: number;
                                        error?: {
                                            code: number;
                                            message: string;
                                        };
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/coworker/v1/sessions/:session_id/messages`,
                                path
                            ),
                            method: "POST",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=coworker&resource=session.message&apiName=events&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=events&project=coworker&resource=session.message&version=v1 document }
                 *
                 * 获取回复事件
                 *
                 * 通过 HTTP 轮询获取一条 AI 回复的增量事件。适合无法保持长连接的应用，也可在 SSE 断开后继续读取。
                 */
                events: async (
                    payload?: {
                        path: { session_id: string; message_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code: number;
                                msg: string;
                                data?: {
                                    events: Array<{
                                        message_id: string;
                                        role: string;
                                        status: string;
                                        content_blocks: Array<{
                                            type: string;
                                            id?: string;
                                            status?: string;
                                            title?: string;
                                            detail?: string;
                                            delta?: string;
                                        }>;
                                        create_time: number;
                                        error?: {
                                            code: number;
                                            message: string;
                                        };
                                        event_id: string;
                                    }>;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/coworker/v1/sessions/:session_id/messages/:message_id/events`,
                                path
                            ),
                            method: "GET",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=coworker&resource=session.message&apiName=get&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=coworker&resource=session.message&version=v1 document }
                 *
                 * 获取单条消息
                 *
                 * 读取一条用户消息或 AI 回复的当前快照。生成中的回复包含截至本次查询时已产生的内容。刷新时用新快照替换旧快照，避免重复拼接文本。
                 */
                get: async (
                    payload?: {
                        path: { session_id: string; message_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code: number;
                                msg: string;
                                data?: {
                                    message_id: string;
                                    role: string;
                                    status?: string;
                                    content_blocks: Array<{
                                        type: string;
                                        id?: string;
                                        status?: string;
                                        title?: string;
                                        detail?: string;
                                        text?: string;
                                    }>;
                                    create_time: number;
                                    error?: { code: number; message: string };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/coworker/v1/sessions/:session_id/messages/:message_id`,
                                path
                            ),
                            method: "GET",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=coworker&resource=session.message&apiName=stream&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=stream&project=coworker&resource=session.message&version=v1 document }
                 *
                 * 获取回复流
                 *
                 * 通过服务器发送事件（SSE）长连接实时接收一条 AI 回复的执行步骤、文本增量和最终状态。可直接订阅，也可从[获取回复事件](https://open.feishu.cn/document/uAjLw4CM/ukTMukTMukTM/doubao/doubao-openapi/coworker-v1/session-message/events)切换到 SSE，两者共用同一条回复的事件游标。
                 */
                stream: async (
                    payload?: {
                        path: { session_id: string; message_id: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code: number;
                                msg: string;
                                data?: {
                                    message_id: string;
                                    role: string;
                                    status: string;
                                    content_blocks: Array<{
                                        type: string;
                                        id?: string;
                                        status?: string;
                                        title?: string;
                                        detail?: string;
                                        delta?: string;
                                    }>;
                                    create_time: number;
                                    error?: { code: number; message: string };
                                    event_id: string;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/coworker/v1/sessions/:session_id/messages/:message_id/stream`,
                                path
                            ),
                            method: "GET",
                            data,
                            params,
                            headers,
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });
                },
            },
        },
    };
}
