import identity from "lodash.identity";
import pickBy from "lodash.pickby";
import fs from "fs";
import { fillApiPath } from "@node-sdk/utils";
import { Logger } from "@node-sdk/typings";
import { formatErrors } from "@node-sdk/client/utils";
import { IRequestOptions } from "@node-sdk/code-gen/types";
import { IPayload } from "@node-sdk/client/types";
import { HttpInstance } from "@node-sdk/typings/http";
import { Readable } from "stream";
import { stringify } from "qs";
import mindnote from "./mindnote";

// auto gen
export default abstract class Client extends mindnote {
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
    minutes = {
        v1: {
            /**
             * minute.transcript
             */
            minuteTranscript: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=minutes&resource=minute.transcript&apiName=get&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=minutes&resource=minute.transcript&version=v1 document }
                 *
                 * 导出妙记文字记录
                 *
                 * 获取妙记的对话文本
                 */
                get: async (
                    payload?: {
                        params?: {
                            need_speaker?: boolean;
                            need_timestamp?: boolean;
                            file_format?: string;
                        };
                        path: { minute_token: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    const res = await this.httpInstance
                        .request<any, any>({
                            url: fillApiPath(
                                `${this.domain}/open-apis/minutes/v1/minutes/:minute_token/transcript`,
                                path
                            ),
                            method: "GET",
                            headers,
                            data,
                            params,
                            responseType: "stream",
                            paramsSerializer: (params) =>
                                stringify(params, { arrayFormat: "repeat" }),
                            $return_headers: true,
                        })
                        .catch((e) => {
                            this.logger.error(formatErrors(e));
                            throw e;
                        });

                    const checkIsReadable = () => {
                        const consumedError =
                            "The stream has already been consumed";
                        if (!res.data.readable) {
                            this.logger.error(consumedError);
                            throw new Error(consumedError);
                        }
                    };

                    return {
                        writeFile: async (filePath: string) => {
                            checkIsReadable();
                            return new Promise((resolve, reject) => {
                                const writableStream =
                                    fs.createWriteStream(filePath);
                                writableStream.on("finish", () => {
                                    resolve(filePath);
                                });
                                writableStream.on("error", (e) => {
                                    reject(e);
                                });
                                res.data.pipe(writableStream);
                            });
                        },
                        getReadableStream: () => {
                            checkIsReadable();
                            return res.data as Readable;
                        },
                        headers: res.headers,
                    };
                },
            },
            /**
             * minute.statistics
             */
            minuteStatistics: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=minutes&resource=minute.statistics&apiName=get&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=minutes&resource=minute.statistics&version=v1 document }
                 *
                 * 获取妙记统计数据
                 *
                 * 通过这个接口，可以获得妙记的访问情况统计，包含PV、UV、访问过的 user id、访问过的 user timestamp。
                 */
                get: async (
                    payload?: {
                        params?: {
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path: { minute_token: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    statistics?: {
                                        user_view_count?: string;
                                        page_view_count?: string;
                                        user_view_list?: Array<{
                                            user_id?: string;
                                            view_time?: string;
                                        }>;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/minutes/v1/minutes/:minute_token/statistics`,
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
             * minute.media
             */
            minuteMedia: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=minutes&resource=minute.media&apiName=get&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=minutes&resource=minute.media&version=v1 document }
                 *
                 * 下载妙记音视频文件
                 *
                 * 获取妙记的音视频文件
                 */
                get: async (
                    payload?: {
                        path: { minute_token: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: { download_url?: string };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/minutes/v1/minutes/:minute_token/media`,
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
             * minute
             */
            minute: {
                /**
                 * {@link https://open.feishu.cn/api-explorer?project=minutes&resource=minute&apiName=subscription&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=subscription&project=minutes&resource=minute&version=v1 document }
                 *
                 * 订阅妙记变更事件
                 *
                 * 订阅当前用户身份相关的妙记资源变更事件。通过指定事件类型，来订阅妙记资源不同的事件变更。
                 */
                subscription: async (
                    payload?: {
                        data?: { event_type?: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            { code?: number; msg?: string; data?: {} }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/minutes/v1/minutes/subscription`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=minutes&resource=minute&apiName=unsubscription&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=unsubscription&project=minutes&resource=minute&version=v1 document }
                 *
                 * 取消订阅妙记变更事件
                 *
                 * 取消订阅当前用户身份相关的妙记资源变更事件。通过指定事件类型，来取消订阅妙记资源对应的事件变更。
                 */
                unsubscription: async (
                    payload?: {
                        data?: { event_type?: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            { code?: number; msg?: string; data?: {} }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/minutes/v1/minutes/unsubscription`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=minutes&resource=minute&apiName=get&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=get&project=minutes&resource=minute&version=v1 document }
                 *
                 * 获取单个妙记信息
                 *
                 * 获取一篇妙记的基础概述信息，包含 `owner_id`（妙记所有者）、`create_time`（妙记创建时间）、标题、封面、时长和 URL
                 */
                get: async (
                    payload?: {
                        params?: {
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                        path: { minute_token: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    minute?: {
                                        token?: string;
                                        owner_id?: string;
                                        create_time?: string;
                                        title?: string;
                                        cover?: string;
                                        duration?: string;
                                        url?: string;
                                        note_id?: string;
                                        generated_source?: {
                                            source_type?: string;
                                            source_entity_id?: string;
                                        };
                                        status?: number;
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/minutes/v1/minutes/:minute_token`,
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
                searchWithIterator: async (
                    payload?: {
                        data?: {
                            query?: string;
                            filter?: {
                                owner_ids?: Array<string>;
                                participant_ids?: Array<string>;
                                create_time?: {
                                    start_time?: string;
                                    end_time?: string;
                                };
                            };
                            sorter?: "create_time_desc";
                        };
                        params?: {
                            page_size?: number;
                            page_token?: string;
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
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
                                    `${this.domain}/open-apis/minutes/v1/minutes/search`,
                                    path
                                ),
                                method: "POST",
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
                                                code?: number;
                                                msg?: string;
                                                data?: {
                                                    items: Array<{
                                                        token: string;
                                                        display_info?: string;
                                                        meta_data?: {
                                                            app_link?: string;
                                                            avatar?: string;
                                                            description?: string;
                                                        };
                                                    }>;
                                                    total?: number;
                                                    has_more: boolean;
                                                    page_token?: string;
                                                    notice?: string;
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
                 * {@link https://open.feishu.cn/api-explorer?project=minutes&resource=minute&apiName=search&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=search&project=minutes&resource=minute&version=v1 document }
                 *
                 * 搜索妙记
                 *
                 * 根据关键词、时间范围等条件搜索妙记，返回符合条件的妙记列表，包含妙记 token（用于标识妙记的唯一身份）、标题、开始时间等信息。
                 */
                search: async (
                    payload?: {
                        data?: {
                            query?: string;
                            filter?: {
                                owner_ids?: Array<string>;
                                participant_ids?: Array<string>;
                                create_time?: {
                                    start_time?: string;
                                    end_time?: string;
                                };
                            };
                            sorter?: "create_time_desc";
                        };
                        params?: {
                            page_size?: number;
                            page_token?: string;
                            user_id_type?: "user_id" | "union_id" | "open_id";
                        };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    items: Array<{
                                        token: string;
                                        display_info?: string;
                                        meta_data?: {
                                            app_link?: string;
                                            avatar?: string;
                                            description?: string;
                                        };
                                    }>;
                                    total?: number;
                                    has_more: boolean;
                                    page_token?: string;
                                    notice?: string;
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/minutes/v1/minutes/search`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=minutes&resource=minute&apiName=artifacts&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=artifacts&project=minutes&resource=minute&version=v1 document }
                 *
                 * 获取妙记AI产物
                 *
                 * 通过妙记唯一标识minute_token获取妙记总结、章节、待办、关键词、逐字稿等AI产物
                 */
                artifacts: async (
                    payload?: {
                        params?: { need_artifact_status?: boolean };
                        path: { minute_token: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: {
                                    summary?: string;
                                    minute_chapters?: Array<{
                                        title?: string;
                                        start_ms?: string;
                                        stop_ms?: string;
                                        summary_content?: string;
                                    }>;
                                    minute_todos?: Array<{
                                        content?: string;
                                        assignees?: Array<string>;
                                        is_done?: boolean;
                                        todo_id?: string;
                                        operation?: string;
                                    }>;
                                    keywords?: Array<string>;
                                    transcript?: string;
                                    artifact_status?: {
                                        summary?: {
                                            status?:
                                                | "completed"
                                                | "generating"
                                                | "skipped";
                                        };
                                        minute_chapters?: {
                                            status?:
                                                | "completed"
                                                | "generating"
                                                | "skipped";
                                        };
                                        minute_todos?: {
                                            status?:
                                                | "completed"
                                                | "generating"
                                                | "skipped";
                                        };
                                        keywords?: {
                                            status?:
                                                | "completed"
                                                | "generating"
                                                | "skipped";
                                        };
                                        transcript?: {
                                            status?:
                                                | "completed"
                                                | "generating"
                                                | "skipped";
                                        };
                                    };
                                };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/minutes/v1/minutes/:minute_token/artifacts`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=minutes&resource=minute&apiName=clip&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=clip&project=minutes&resource=minute&version=v1 document }
                 *
                 * 创建妙记片段
                 *
                 * 基于一篇已完成的妙记及指定的时间范围，创建一篇新的妙记片段。接口成功响应表示妙记片段已提交创建，不代表文字记录和媒体文件已生成完成，文字记录和媒体文件将在后台异步生成。
                 *
                 * - 妙记必须存在、已生成完成、不在回收站中且不能处于审核失败状态。;- 妙记片段不能继续创建子片段。;- 调用用户必须拥有创建该妙记片段的权限，并通过数据访问控制检查。;- 妙记所有者必须有足够的存储空间。;- 每个时间范围必须大于 1000 毫秒；重叠或相邻范围会被合并。
                 */
                clip: async (
                    payload?: {
                        data: {
                            time_ranges: Array<{
                                start_time?: string;
                                end_time?: string;
                            }>;
                            title?: string;
                        };
                        path: { minute_token: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: { minute_url?: string };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/minutes/v1/minutes/:minute_token/clip`,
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
                 * {@link https://open.feishu.cn/api-explorer?project=minutes&resource=minute&apiName=upload&version=v1 click to debug }
                 *
                 * {@link https://open.feishu.cn/api-explorer?from=op_doc_tab&apiName=upload&project=minutes&resource=minute&version=v1 document }
                 *
                 * 云空间文件生成妙记
                 *
                 * 先获取云空间文件的token，再根据给定的云空间文件token生成妙记。云空间文件token的获取方式请参考[云空间文件概述](https://open.feishu.cn/document/docs/drive-v1/file/file-overview)
                 *
                 * - 以user_access_token（用户身份访问令牌）发起请求时，用户需要对云空间文件具有下载权限。你可以使用[获取云文档权限设置](https://open.feishu.cn/document/server-docs/docs/permission/permission-public/get-2)或在云文档页面->分享->权限设置中检查“谁可以创建副本、打印和下载”。
                 */
                upload: async (
                    payload?: {
                        data: { file_token: string };
                    },
                    options?: IRequestOptions
                ) => {
                    const { headers, params, data, path } =
                        await this.formatPayload(payload, options);

                    return this.httpInstance
                        .request<
                            any,
                            {
                                code?: number;
                                msg?: string;
                                data?: { minute_url?: string };
                            }
                        >({
                            url: fillApiPath(
                                `${this.domain}/open-apis/minutes/v1/minutes/upload`,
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
            },
        },
    };
}
